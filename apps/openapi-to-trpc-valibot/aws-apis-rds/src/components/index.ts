import * as v from 'valibot'

export const DBClusterNotFoundFaultSchema = v.any()

export type DBClusterNotFoundFaultSchema = v.InferOutput<typeof DBClusterNotFoundFaultSchema>

export const DBClusterRoleAlreadyExistsFaultSchema = v.any()

export type DBClusterRoleAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBClusterRoleAlreadyExistsFaultSchema
>

export const InvalidDBClusterStateFaultSchema = v.any()

export type InvalidDBClusterStateFaultSchema = v.InferOutput<
  typeof InvalidDBClusterStateFaultSchema
>

export const DBClusterRoleQuotaExceededFaultSchema = v.any()

export type DBClusterRoleQuotaExceededFaultSchema = v.InferOutput<
  typeof DBClusterRoleQuotaExceededFaultSchema
>

export const DBInstanceNotFoundFaultSchema = v.any()

export type DBInstanceNotFoundFaultSchema = v.InferOutput<typeof DBInstanceNotFoundFaultSchema>

export const DBInstanceRoleAlreadyExistsFaultSchema = v.any()

export type DBInstanceRoleAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBInstanceRoleAlreadyExistsFaultSchema
>

export const InvalidDBInstanceStateFaultSchema = v.any()

export type InvalidDBInstanceStateFaultSchema = v.InferOutput<
  typeof InvalidDBInstanceStateFaultSchema
>

export const DBInstanceRoleQuotaExceededFaultSchema = v.any()

export type DBInstanceRoleQuotaExceededFaultSchema = v.InferOutput<
  typeof DBInstanceRoleQuotaExceededFaultSchema
>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const SourceIdsListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type SourceIdsListSchema = v.InferOutput<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type EventCategoriesListSchema = v.InferOutput<typeof EventCategoriesListSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const EventSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      CustomerAwsId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services customer account associated with the RDS event notification subscription.',
          ),
        ),
      ]),
      CustSubscriptionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The RDS event notification subscription Id.')),
      ]),
      SnsTopicArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The topic ARN of the RDS event notification subscription.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the RDS event notification subscription.</p> <p>Constraints:</p> <p>Can be one of the following: creating | modifying | deleting | active | no-permission | topic-not-exist</p> <p>The status "no-permission" indicates that RDS no longer has permission to post to the SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p>',
          ),
        ),
      ]),
      SubscriptionCreationTime: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The time the RDS event notification subscription was created.'),
        ),
      ]),
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The source type for the RDS event notification subscription.'),
        ),
      ]),
      SourceIdsList: v.intersect([
        SourceIdsListSchema,
        v.pipe(
          v.any(),
          v.description('A list of source IDs for the RDS event notification subscription.'),
        ),
      ]),
      EventCategoriesList: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description('A list of event categories for the RDS event notification subscription.'),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating if the subscription is enabled. True indicates the subscription is enabled.',
          ),
        ),
      ]),
      EventSubscriptionArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the event subscription.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the results of a successful invocation of the <code>DescribeEventSubscriptions</code> action.',
  ),
)

export type EventSubscriptionSchema = v.InferOutput<typeof EventSubscriptionSchema>

export const AddSourceIdentifierToSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type AddSourceIdentifierToSubscriptionResultSchema = v.InferOutput<
  typeof AddSourceIdentifierToSubscriptionResultSchema
>

export const SubscriptionNotFoundFaultSchema = v.any()

export type SubscriptionNotFoundFaultSchema = v.InferOutput<typeof SubscriptionNotFoundFaultSchema>

export const SourceNotFoundFaultSchema = v.any()

export type SourceNotFoundFaultSchema = v.InferOutput<typeof SourceNotFoundFaultSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Metadata assigned to an Amazon RDS resource consisting of a key-value pair.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> </p>',
  ),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const DBSnapshotNotFoundFaultSchema = v.any()

export type DBSnapshotNotFoundFaultSchema = v.InferOutput<typeof DBSnapshotNotFoundFaultSchema>

export const DBProxyNotFoundFaultSchema = v.any()

export type DBProxyNotFoundFaultSchema = v.InferOutput<typeof DBProxyNotFoundFaultSchema>

export const DBProxyTargetGroupNotFoundFaultSchema = v.any()

export type DBProxyTargetGroupNotFoundFaultSchema = v.InferOutput<
  typeof DBProxyTargetGroupNotFoundFaultSchema
>

export const BlueGreenDeploymentNotFoundFaultSchema = v.any()

export type BlueGreenDeploymentNotFoundFaultSchema = v.InferOutput<
  typeof BlueGreenDeploymentNotFoundFaultSchema
>

export const TStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TStampSchema = v.InferOutput<typeof TStampSchema>

export const PendingMaintenanceActionSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of pending maintenance action that is available for the resource. Valid actions are <code>system-update</code>, <code>db-upgrade</code>, <code>hardware-maintenance</code>, and <code>ca-certificate-rotation</code>.',
          ),
        ),
      ]),
      AutoAppliedAfterDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date of the maintenance window when the action is applied. The maintenance action is applied to the resource during its first maintenance window after this date.',
          ),
        ),
      ]),
      ForcedApplyDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date when the maintenance action is automatically applied.</p> <p>On this date, the maintenance action is applied to the resource as soon as possible, regardless of the maintenance window for the resource. There might be a delay of one or more days from this date before the maintenance action is applied.</p>',
          ),
        ),
      ]),
      OptInStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the type of opt-in request that has been received for the resource.',
          ),
        ),
      ]),
      CurrentApplyDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The effective date when the pending maintenance action is applied to the resource. This date takes into account opt-in requests received from the <code>ApplyPendingMaintenanceAction</code> API, the <code>AutoAppliedAfterDate</code>, and the <code>ForcedApplyDate</code>. This value is blank if an opt-in request has not been received and nothing has been specified as <code>AutoAppliedAfterDate</code> or <code>ForcedApplyDate</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A description providing more detail about the maintenance action.'),
        ),
      ]),
    }),
  ),
  v.description('Provides information about a pending maintenance action for a resource.'),
)

export type PendingMaintenanceActionSchema = v.InferOutput<typeof PendingMaintenanceActionSchema>

export const PendingMaintenanceActionDetailsSchema = v.array(
  v.intersect([PendingMaintenanceActionSchema, v.any()]),
)

export type PendingMaintenanceActionDetailsSchema = v.InferOutput<
  typeof PendingMaintenanceActionDetailsSchema
>

export const ResourcePendingMaintenanceActionsSchema = v.pipe(
  v.partial(
    v.object({
      ResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the resource that has pending maintenance actions.'),
        ),
      ]),
      PendingMaintenanceActionDetails: v.intersect([
        PendingMaintenanceActionDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list that provides details about the pending maintenance actions for the resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the pending maintenance actions for a resource.'),
)

export type ResourcePendingMaintenanceActionsSchema = v.InferOutput<
  typeof ResourcePendingMaintenanceActionsSchema
>

export const ApplyPendingMaintenanceActionResultSchema = v.partial(
  v.object({ ResourcePendingMaintenanceActions: ResourcePendingMaintenanceActionsSchema }),
)

export type ApplyPendingMaintenanceActionResultSchema = v.InferOutput<
  typeof ApplyPendingMaintenanceActionResultSchema
>

export const ResourceNotFoundFaultSchema = v.any()

export type ResourceNotFoundFaultSchema = v.InferOutput<typeof ResourceNotFoundFaultSchema>

export const EC2SecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the status of the EC2 security group. Status can be "authorizing", "authorized", "revoking", and "revoked".',
          ),
        ),
      ]),
      EC2SecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the EC2 security group.')),
      ]),
      EC2SecurityGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the id of the EC2 security group.')),
      ]),
      EC2SecurityGroupOwnerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Amazon Web Services ID of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> field.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>AuthorizeDBSecurityGroupIngress</code> </p> </li> <li> <p> <code>DescribeDBSecurityGroups</code> </p> </li> <li> <p> <code>RevokeDBSecurityGroupIngress</code> </p> </li> </ul>',
  ),
)

export type EC2SecurityGroupSchema = v.InferOutput<typeof EC2SecurityGroupSchema>

export const EC2SecurityGroupListSchema = v.array(v.intersect([EC2SecurityGroupSchema, v.any()]))

export type EC2SecurityGroupListSchema = v.InferOutput<typeof EC2SecurityGroupListSchema>

export const IPRangeSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the status of the IP range. Status can be "authorizing", "authorized", "revoking", and "revoked".',
          ),
        ),
      ]),
      CIDRIP: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the IP range.')),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <code>DescribeDBSecurityGroups</code> action.',
  ),
)

export type IPRangeSchema = v.InferOutput<typeof IPRangeSchema>

export const IPRangeListSchema = v.array(v.intersect([IPRangeSchema, v.any()]))

export type IPRangeListSchema = v.InferOutput<typeof IPRangeListSchema>

export const DBSecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      OwnerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the Amazon Web Services ID of the owner of a specific DB security group.',
          ),
        ),
      ]),
      DBSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the DB security group.')),
      ]),
      DBSecurityGroupDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the description of the DB security group.')),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the VpcId of the DB security group.')),
      ]),
      EC2SecurityGroups: v.intersect([
        EC2SecurityGroupListSchema,
        v.pipe(
          v.any(),
          v.description('Contains a list of <code>EC2SecurityGroup</code> elements.'),
        ),
      ]),
      IPRanges: v.intersect([
        IPRangeListSchema,
        v.pipe(v.any(), v.description('Contains a list of <code>IPRange</code> elements.')),
      ]),
      DBSecurityGroupArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB security group.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details for an Amazon RDS DB security group.</p> <p>This data type is used as a response element in the <code>DescribeDBSecurityGroups</code> action.</p>',
  ),
)

export type DBSecurityGroupSchema = v.InferOutput<typeof DBSecurityGroupSchema>

export const AuthorizeDBSecurityGroupIngressResultSchema = v.partial(
  v.object({ DBSecurityGroup: DBSecurityGroupSchema }),
)

export type AuthorizeDBSecurityGroupIngressResultSchema = v.InferOutput<
  typeof AuthorizeDBSecurityGroupIngressResultSchema
>

export const DBSecurityGroupNotFoundFaultSchema = v.any()

export type DBSecurityGroupNotFoundFaultSchema = v.InferOutput<
  typeof DBSecurityGroupNotFoundFaultSchema
>

export const InvalidDBSecurityGroupStateFaultSchema = v.any()

export type InvalidDBSecurityGroupStateFaultSchema = v.InferOutput<
  typeof InvalidDBSecurityGroupStateFaultSchema
>

export const AuthorizationAlreadyExistsFaultSchema = v.any()

export type AuthorizationAlreadyExistsFaultSchema = v.InferOutput<
  typeof AuthorizationAlreadyExistsFaultSchema
>

export const AuthorizationQuotaExceededFaultSchema = v.any()

export type AuthorizationQuotaExceededFaultSchema = v.InferOutput<
  typeof AuthorizationQuotaExceededFaultSchema
>

export const DBClusterBacktrackSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster.',
          ),
        ),
      ]),
      BacktrackIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains the backtrack identifier.')),
      ]),
      BacktrackTo: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the time to which the DB cluster was backtracked.'),
        ),
      ]),
      BacktrackedFrom: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the time from which the DB cluster was backtracked.'),
        ),
      ]),
      BacktrackRequestCreationTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp of the time at which the backtrack was requested.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the backtrack. This property returns one of the following values:</p> <ul> <li> <p> <code>applying</code> - The backtrack is currently being applied to or rolled back from the DB cluster.</p> </li> <li> <p> <code>completed</code> - The backtrack has successfully been applied to or rolled back from the DB cluster.</p> </li> <li> <p> <code>failed</code> - An error occurred while the backtrack was applied to or rolled back from the DB cluster.</p> </li> <li> <p> <code>pending</code> - The backtrack is currently pending application to or rollback from the DB cluster.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <code>DescribeDBClusterBacktracks</code> action.',
  ),
)

export type DBClusterBacktrackSchema = v.InferOutput<typeof DBClusterBacktrackSchema>

export const StringListSchema = v.array(StringSchema)

export type StringListSchema = v.InferOutput<typeof StringListSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const ExportSourceTypeSchema = v.picklist(['SNAPSHOT', 'CLUSTER'])

export type ExportSourceTypeSchema = v.InferOutput<typeof ExportSourceTypeSchema>

export const ExportTaskSchema = v.pipe(
  v.partial(
    v.object({
      ExportTaskIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique identifier for the snapshot or cluster export task. This ID isn't an identifier for the Amazon S3 bucket where the data is exported.",
          ),
        ),
      ]),
      SourceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the snapshot or cluster exported to Amazon S3.',
          ),
        ),
      ]),
      ExportOnly: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The data exported from the snapshot or cluster. Valid values are the following:</p> <ul> <li> <p> <code>database</code> - Export all the data from a specified database.</p> </li> <li> <p> <code>database.table</code> <i>table-name</i> - Export a table of the snapshot or cluster. This format is valid only for RDS for MySQL, RDS for MariaDB, and Aurora MySQL.</p> </li> <li> <p> <code>database.schema</code> <i>schema-name</i> - Export a database schema of the snapshot or cluster. This format is valid only for RDS for PostgreSQL and Aurora PostgreSQL.</p> </li> <li> <p> <code>database.schema.table</code> <i>table-name</i> - Export a table of the database schema. This format is valid only for RDS for PostgreSQL and Aurora PostgreSQL.</p> </li> </ul>',
          ),
        ),
      ]),
      SnapshotTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time that the snapshot was created.')),
      ]),
      TaskStartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The time that the snapshot or cluster export task started.'),
        ),
      ]),
      TaskEndTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time that the snapshot or cluster export task ended.')),
      ]),
      S3Bucket: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 bucket that the snapshot or cluster is exported to.'),
        ),
      ]),
      S3Prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 bucket prefix that is the file name and path of the exported data.',
          ),
        ),
      ]),
      IamRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the IAM role that is used to write to Amazon S3 when exporting a snapshot or cluster.',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The key identifier of the Amazon Web Services KMS key that is used to encrypt the data when it's exported to Amazon S3. The KMS key identifier is its key ARN, key ID, alias ARN, or alias name. The IAM role used for the export must have encryption and decryption permissions to use this KMS key.",
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The progress status of the export task. The status can be one of the following:</p> <ul> <li> <p> <code>CANCELED</code> </p> </li> <li> <p> <code>CANCELING</code> </p> </li> <li> <p> <code>COMPLETE</code> </p> </li> <li> <p> <code>FAILED</code> </p> </li> <li> <p> <code>IN_PROGRESS</code> </p> </li> <li> <p> <code>STARTING</code> </p> </li> </ul>',
          ),
        ),
      ]),
      PercentProgress: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The progress of the snapshot or cluster export task as a percentage.'),
        ),
      ]),
      TotalExtractedDataInGB: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The total amount of data exported, in gigabytes.')),
      ]),
      FailureCause: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reason the export failed, if it failed.')),
      ]),
      WarningMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A warning about the snapshot or cluster export task.')),
      ]),
      SourceType: v.intersect([
        ExportSourceTypeSchema,
        v.pipe(v.any(), v.description('The type of source for the export.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of a snapshot or cluster export to Amazon S3.</p> <p>This data type is used as a response element in the <code>DescribeExportTasks</code> action.</p>',
  ),
)

export type ExportTaskSchema = v.InferOutput<typeof ExportTaskSchema>

export const ExportTaskNotFoundFaultSchema = v.any()

export type ExportTaskNotFoundFaultSchema = v.InferOutput<typeof ExportTaskNotFoundFaultSchema>

export const InvalidExportTaskStateFaultSchema = v.any()

export type InvalidExportTaskStateFaultSchema = v.InferOutput<
  typeof InvalidExportTaskStateFaultSchema
>

export const DBClusterParameterGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB cluster parameter group.')),
      ]),
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the DB parameter group family that this DB cluster parameter group is compatible with.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the customer-specified description for this DB cluster parameter group.',
          ),
        ),
      ]),
      DBClusterParameterGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the DB cluster parameter group.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon RDS DB cluster parameter group.</p> <p>This data type is used as a response element in the <code>DescribeDBClusterParameterGroups</code> action.</p>',
  ),
)

export type DBClusterParameterGroupSchema = v.InferOutput<typeof DBClusterParameterGroupSchema>

export const CopyDBClusterParameterGroupResultSchema = v.partial(
  v.object({ DBClusterParameterGroup: DBClusterParameterGroupSchema }),
)

export type CopyDBClusterParameterGroupResultSchema = v.InferOutput<
  typeof CopyDBClusterParameterGroupResultSchema
>

export const DBParameterGroupNotFoundFaultSchema = v.any()

export type DBParameterGroupNotFoundFaultSchema = v.InferOutput<
  typeof DBParameterGroupNotFoundFaultSchema
>

export const DBParameterGroupQuotaExceededFaultSchema = v.any()

export type DBParameterGroupQuotaExceededFaultSchema = v.InferOutput<
  typeof DBParameterGroupQuotaExceededFaultSchema
>

export const DBParameterGroupAlreadyExistsFaultSchema = v.any()

export type DBParameterGroupAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBParameterGroupAlreadyExistsFaultSchema
>

export const AvailabilityZonesSchema = v.array(v.intersect([StringSchema, v.any()]))

export type AvailabilityZonesSchema = v.InferOutput<typeof AvailabilityZonesSchema>

export const TagListSchema = v.pipe(
  v.array(v.intersect([TagSchema, v.any()])),
  v.description(
    'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
  ),
)

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const DBClusterSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the list of Availability Zones (AZs) where instances in the DB cluster snapshot can be restored.',
          ),
        ),
      ]),
      DBClusterSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the identifier for the DB cluster snapshot.')),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the DB cluster identifier of the DB cluster that this DB cluster snapshot was created from.',
          ),
        ),
      ]),
      SnapshotCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the time when the snapshot was taken, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the name of the database engine for this DB cluster snapshot.'),
        ),
      ]),
      EngineMode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the engine mode of the database engine for this DB cluster snapshot.',
          ),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Specifies the allocated storage size in gibibytes (GiB).')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the status of this DB cluster snapshot. Valid statuses are the following:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>copying</code> </p> </li> <li> <p> <code>creating</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the port that the DB cluster was listening on at the time of the snapshot.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the VPC ID associated with the DB cluster snapshot.'),
        ),
      ]),
      ClusterCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the master username for this DB cluster snapshot.'),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the version of the database engine for this DB cluster snapshot.',
          ),
        ),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the license model information for this DB cluster snapshot.'),
        ),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the type of the DB cluster snapshot.')),
      ]),
      PercentProgress: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the percentage of the estimated data that has been transferred.',
          ),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the DB cluster snapshot is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>StorageEncrypted</code> is true, the Amazon Web Services KMS key identifier for the encrypted DB cluster snapshot.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          ),
        ),
      ]),
      DBClusterSnapshotArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the Amazon Resource Name (ARN) for the DB cluster snapshot.'),
        ),
      ]),
      SourceDBClusterSnapshotArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the DB cluster snapshot was copied from a source DB cluster snapshot, the Amazon Resource Name (ARN) for the source DB cluster snapshot, otherwise, a null value.',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          ),
        ),
      ]),
      TagList: TagListSchema,
      DBSystemId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The storage type associated with the DB cluster snapshot.</p> <p>This setting is only for Aurora DB clusters.</p>',
          ),
        ),
      ]),
      DbClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the resource ID of the DB cluster that this DB cluster snapshot was created from.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details for an Amazon RDS DB cluster snapshot</p> <p>This data type is used as a response element in the <code>DescribeDBClusterSnapshots</code> action.</p>',
  ),
)

export type DBClusterSnapshotSchema = v.InferOutput<typeof DBClusterSnapshotSchema>

export const CopyDBClusterSnapshotResultSchema = v.partial(
  v.object({ DBClusterSnapshot: DBClusterSnapshotSchema }),
)

export type CopyDBClusterSnapshotResultSchema = v.InferOutput<
  typeof CopyDBClusterSnapshotResultSchema
>

export const DBClusterSnapshotAlreadyExistsFaultSchema = v.any()

export type DBClusterSnapshotAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBClusterSnapshotAlreadyExistsFaultSchema
>

export const DBClusterSnapshotNotFoundFaultSchema = v.any()

export type DBClusterSnapshotNotFoundFaultSchema = v.InferOutput<
  typeof DBClusterSnapshotNotFoundFaultSchema
>

export const InvalidDBClusterSnapshotStateFaultSchema = v.any()

export type InvalidDBClusterSnapshotStateFaultSchema = v.InferOutput<
  typeof InvalidDBClusterSnapshotStateFaultSchema
>

export const SnapshotQuotaExceededFaultSchema = v.any()

export type SnapshotQuotaExceededFaultSchema = v.InferOutput<
  typeof SnapshotQuotaExceededFaultSchema
>

export const KMSKeyNotAccessibleFaultSchema = v.any()

export type KMSKeyNotAccessibleFaultSchema = v.InferOutput<typeof KMSKeyNotAccessibleFaultSchema>

export const DBParameterGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB parameter group.')),
      ]),
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the DB parameter group family that this DB parameter group is compatible with.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides the customer-specified description for this DB parameter group.'),
        ),
      ]),
      DBParameterGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the DB parameter group.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon RDS DB parameter group.</p> <p>This data type is used as a response element in the <code>DescribeDBParameterGroups</code> action.</p>',
  ),
)

export type DBParameterGroupSchema = v.InferOutput<typeof DBParameterGroupSchema>

export const CopyDBParameterGroupResultSchema = v.partial(
  v.object({ DBParameterGroup: DBParameterGroupSchema }),
)

export type CopyDBParameterGroupResultSchema = v.InferOutput<
  typeof CopyDBParameterGroupResultSchema
>

export const IntegerOptionalSchema = v.pipe(v.number(), v.integer())

export type IntegerOptionalSchema = v.InferOutput<typeof IntegerOptionalSchema>

export const ProcessorFeatureSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the processor feature. Valid names are <code>coreCount</code> and <code>threadsPerCore</code>.',
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of a processor feature name.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the processor features of a DB instance class.</p> <p>To specify the number of CPU cores, use the <code>coreCount</code> feature name for the <code>Name</code> parameter. To specify the number of threads per core, use the <code>threadsPerCore</code> feature name for the <code>Name</code> parameter.</p> <p>You can set the processor features of the DB instance class for a DB instance when you call one of the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromS3</code> </p> </li> <li> <p> <code>RestoreDBInstanceToPointInTime</code> </p> </li> </ul> <p>You can view the valid processor values for a particular instance class by calling the <code>DescribeOrderableDBInstanceOptions</code> action and specifying the instance class for the <code>DBInstanceClass</code> parameter.</p> <p>In addition, you can use the following actions for DB instance class processor information:</p> <ul> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribeDBSnapshots</code> </p> </li> <li> <p> <code>DescribeValidDBInstanceModifications</code> </p> </li> </ul> <p>If you call <code>DescribeDBInstances</code>, <code>ProcessorFeature</code> returns non-null values only if the following conditions are met:</p> <ul> <li> <p>You are accessing an Oracle DB instance.</p> </li> <li> <p>Your Oracle DB instance class supports configuring the number of CPU cores and threads per core.</p> </li> <li> <p>The current number CPU cores and threads is set to a non-default value.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html#USER_ConfigureProcessor">Configuring the Processor of the DB Instance Class</a> in the <i>Amazon RDS User Guide. </i> </p>',
  ),
)

export type ProcessorFeatureSchema = v.InferOutput<typeof ProcessorFeatureSchema>

export const ProcessorFeatureListSchema = v.array(v.intersect([ProcessorFeatureSchema, v.any()]))

export type ProcessorFeatureListSchema = v.InferOutput<typeof ProcessorFeatureListSchema>

export const DBSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      DBSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the identifier for the DB snapshot.')),
      ]),
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the DB instance identifier of the DB instance this DB snapshot was created from.',
          ),
        ),
      ]),
      SnapshotCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies when the snapshot was taken in Coordinated Universal Time (UTC). Changes for the copy when the snapshot is copied.',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the database engine.')),
      ]),
      AllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Specifies the allocated storage size in gibibytes (GiB).')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the status of this DB snapshot.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the port that the database engine was listening on at the time of the snapshot.',
          ),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the Availability Zone the DB instance was located in at the time of the DB snapshot.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the VPC ID associated with the DB snapshot.')),
      ]),
      InstanceCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time in Coordinated Universal Time (UTC) when the DB instance, from which the snapshot was taken, was created.',
          ),
        ),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the master username for the DB snapshot.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the version of the database engine.')),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('License model information for the restored DB instance.')),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the type of the DB snapshot.')),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Provisioned IOPS (I/O operations per second) value of the DB instance at the time of the snapshot.',
          ),
        ),
      ]),
      OptionGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the option group name for the DB snapshot.')),
      ]),
      PercentProgress: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The percentage of the estimated data that has been transferred.'),
        ),
      ]),
      SourceRegion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region that the DB snapshot was created in or copied from.',
          ),
        ),
      ]),
      SourceDBSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB snapshot Amazon Resource Name (ARN) that the DB snapshot was copied from. It only has a value in the case of a cross-account or cross-Region copy.',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the storage type associated with DB snapshot.')),
      ]),
      TdeCredentialArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN from the key store with which to associate the instance for TDE encryption.',
          ),
        ),
      ]),
      Encrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the DB snapshot is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>Encrypted</code> is true, the Amazon Web Services KMS key identifier for the encrypted DB snapshot.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          ),
        ),
      ]),
      DBSnapshotArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB snapshot.')),
      ]),
      Timezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone of the DB snapshot. In most cases, the <code>Timezone</code> element is empty. <code>Timezone</code> content appears only for snapshots taken from Microsoft SQL Server DB instances that were created with a time zone specified.',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          ),
        ),
      ]),
      ProcessorFeatures: v.intersect([
        ProcessorFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance when the DB snapshot was created.',
          ),
        ),
      ]),
      DbiResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.",
          ),
        ),
      ]),
      TagList: TagListSchema,
      OriginalSnapshotCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the time of the CreateDBSnapshot operation in Coordinated Universal Time (UTC). Doesn't change when the snapshot is copied.",
          ),
        ),
      ]),
      SnapshotDatabaseTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The timestamp of the most recent transaction applied to the database that you're backing up. Thus, if you restore a snapshot, SnapshotDatabaseTime is the most recent transaction in the restored DB instance. In contrast, originalSnapshotCreateTime specifies the system time that the snapshot completed.</p> <p>If you back up a read replica, you can determine the replica lag by comparing SnapshotDatabaseTime with originalSnapshotCreateTime. For example, if originalSnapshotCreateTime is two hours later than SnapshotDatabaseTime, then the replica lag is two hours.</p>",
          ),
        ),
      ]),
      SnapshotTarget: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies where manual snapshots are stored: Amazon Web Services Outposts or the Amazon Web Services Region.',
          ),
        ),
      ]),
      StorageThroughput: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Specifies the storage throughput for the DB snapshot.')),
      ]),
      DBSystemId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Oracle system identifier (SID), which is the name of the Oracle database instance that manages your database files. The Oracle SID is also the name of your CDB.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon RDS DB snapshot.</p> <p>This data type is used as a response element in the <code>DescribeDBSnapshots</code> action.</p>',
  ),
)

export type DBSnapshotSchema = v.InferOutput<typeof DBSnapshotSchema>

export const CopyDBSnapshotResultSchema = v.partial(v.object({ DBSnapshot: DBSnapshotSchema }))

export type CopyDBSnapshotResultSchema = v.InferOutput<typeof CopyDBSnapshotResultSchema>

export const DBSnapshotAlreadyExistsFaultSchema = v.any()

export type DBSnapshotAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBSnapshotAlreadyExistsFaultSchema
>

export const InvalidDBSnapshotStateFaultSchema = v.any()

export type InvalidDBSnapshotStateFaultSchema = v.InferOutput<
  typeof InvalidDBSnapshotStateFaultSchema
>

export const CustomAvailabilityZoneNotFoundFaultSchema = v.any()

export type CustomAvailabilityZoneNotFoundFaultSchema = v.InferOutput<
  typeof CustomAvailabilityZoneNotFoundFaultSchema
>

export const OptionSettingSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the option that has settings that you can set.'),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current value of the option setting.')),
      ]),
      DefaultValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The default value of the option setting.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the option setting.')),
      ]),
      ApplyType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DB engine specific parameter type.')),
      ]),
      DataType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The data type of the option setting.')),
      ]),
      AllowedValues: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The allowed values of the option setting.')),
      ]),
      IsModifiable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that, when true, indicates the option setting can be modified from the default.',
          ),
        ),
      ]),
      IsCollection: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates if the option setting is part of a collection.')),
      ]),
    }),
  ),
  v.description(
    'Option settings are the actual settings being applied or configured for that option. It is used when you modify an option group or describe option groups. For example, the NATIVE_NETWORK_ENCRYPTION option has a setting called SQLNET.ENCRYPTION_SERVER that can have several different values.',
  ),
)

export type OptionSettingSchema = v.InferOutput<typeof OptionSettingSchema>

export const OptionSettingConfigurationListSchema = v.array(
  v.intersect([OptionSettingSchema, v.any()]),
)

export type OptionSettingConfigurationListSchema = v.InferOutput<
  typeof OptionSettingConfigurationListSchema
>

export const DBSecurityGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      DBSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB security group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the DB security group.')),
      ]),
    }),
  ),
  v.description(
    '<p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RebootDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> <li> <p> <code>RestoreDBInstanceToPointInTime</code> </p> </li> </ul>',
  ),
)

export type DBSecurityGroupMembershipSchema = v.InferOutput<typeof DBSecurityGroupMembershipSchema>

export const DBSecurityGroupMembershipListSchema = v.array(
  v.intersect([DBSecurityGroupMembershipSchema, v.any()]),
)

export type DBSecurityGroupMembershipListSchema = v.InferOutput<
  typeof DBSecurityGroupMembershipListSchema
>

export const VpcSecurityGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      VpcSecurityGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the VPC security group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The membership status of the VPC security group.</p> <p>Currently, the only valid status is <code>active</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element for queries on VPC security group membership.',
  ),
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

export const OptionSchema = v.pipe(
  v.partial(
    v.object({
      OptionName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the option.')),
      ]),
      OptionDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the option.')),
      ]),
      Persistent: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicate if this option is persistent.')),
      ]),
      Permanent: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicate if this option is permanent.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('If required, the port configured for this option to use.')),
      ]),
      OptionVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the option.')),
      ]),
      OptionSettings: v.intersect([
        OptionSettingConfigurationListSchema,
        v.pipe(v.any(), v.description('The option settings for this option.')),
      ]),
      DBSecurityGroupMemberships: v.intersect([
        DBSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the option requires access to a port, then this DB security group allows access to the port.',
          ),
        ),
      ]),
      VpcSecurityGroupMemberships: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the option requires access to a port, then this VPC security group allows access to the port.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Option details.'),
)

export type OptionSchema = v.InferOutput<typeof OptionSchema>

export const OptionsListSchema = v.array(v.intersect([OptionSchema, v.any()]))

export type OptionsListSchema = v.InferOutput<typeof OptionsListSchema>

export const OptionGroupSchema = v.pipe(
  v.partial(
    v.object({
      OptionGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the option group.')),
      ]),
      OptionGroupDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides a description of the option group.')),
      ]),
      EngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the name of the engine that this option group can be applied to.',
          ),
        ),
      ]),
      MajorEngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the major engine version associated with this option group.'),
        ),
      ]),
      Options: v.intersect([
        OptionsListSchema,
        v.pipe(v.any(), v.description('Indicates what options are available in the option group.')),
      ]),
      AllowsVpcAndNonVpcInstanceMemberships: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether this option group can be applied to both VPC and non-VPC instances. The value <code>true</code> indicates the option group can be applied to both VPC and non-VPC instances.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <b>AllowsVpcAndNonVpcInstanceMemberships</b> is <code>false</code>, this field is blank. If <b>AllowsVpcAndNonVpcInstanceMemberships</b> is <code>true</code> and this field is blank, then this option group can be applied to both VPC and non-VPC instances. If this field contains a value, then this option group can only be applied to instances that are in the VPC indicated by this field.',
          ),
        ),
      ]),
      OptionGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the Amazon Resource Name (ARN) for the option group.'),
        ),
      ]),
      SourceOptionGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the option group from which this option group is copied.',
          ),
        ),
      ]),
      SourceAccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Amazon Web Services account ID for the option group from which this option group is copied.',
          ),
        ),
      ]),
      CopyTimestamp: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('Indicates when the option group was copied.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type OptionGroupSchema = v.InferOutput<typeof OptionGroupSchema>

export const CopyOptionGroupResultSchema = v.partial(v.object({ OptionGroup: OptionGroupSchema }))

export type CopyOptionGroupResultSchema = v.InferOutput<typeof CopyOptionGroupResultSchema>

export const OptionGroupAlreadyExistsFaultSchema = v.any()

export type OptionGroupAlreadyExistsFaultSchema = v.InferOutput<
  typeof OptionGroupAlreadyExistsFaultSchema
>

export const OptionGroupNotFoundFaultSchema = v.any()

export type OptionGroupNotFoundFaultSchema = v.InferOutput<typeof OptionGroupNotFoundFaultSchema>

export const OptionGroupQuotaExceededFaultSchema = v.any()

export type OptionGroupQuotaExceededFaultSchema = v.InferOutput<
  typeof OptionGroupQuotaExceededFaultSchema
>

export const BlueGreenDeploymentIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type BlueGreenDeploymentIdentifierSchema = v.InferOutput<
  typeof BlueGreenDeploymentIdentifierSchema
>

export const BlueGreenDeploymentNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
  v.minCodePoints(1),
  v.maxCodePoints(60),
)

export type BlueGreenDeploymentNameSchema = v.InferOutput<typeof BlueGreenDeploymentNameSchema>

export const DatabaseArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[A-Za-z][0-9A-Za-z-:._]*/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type DatabaseArnSchema = v.InferOutput<typeof DatabaseArnSchema>

export const SwitchoverDetailStatusSchema = v.string()

export type SwitchoverDetailStatusSchema = v.InferOutput<typeof SwitchoverDetailStatusSchema>

export const SwitchoverDetailSchema = v.pipe(
  v.partial(
    v.object({
      SourceMember: v.intersect([
        DatabaseArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of a resource in the blue environment.'),
        ),
      ]),
      TargetMember: v.intersect([
        DatabaseArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of a resource in the green environment.'),
        ),
      ]),
      Status: v.intersect([
        SwitchoverDetailStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The switchover status of a resource in a blue/green deployment.</p> <p>Values:</p> <ul> <li> <p> <code>PROVISIONING</code> - The resource is being prepared to switch over.</p> </li> <li> <p> <code>AVAILABLE</code> - The resource is ready to switch over.</p> </li> <li> <p> <code>SWITCHOVER_IN_PROGRESS</code> - The resource is being switched over.</p> </li> <li> <p> <code>SWITCHOVER_COMPLETED</code> - The resource has been switched over.</p> </li> <li> <p> <code>SWITCHOVER_FAILED</code> - The resource attempted to switch over but failed.</p> </li> <li> <p> <code>MISSING_SOURCE</code> - The source resource has been deleted.</p> </li> <li> <p> <code>MISSING_TARGET</code> - The target resource has been deleted.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details about a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type SwitchoverDetailSchema = v.InferOutput<typeof SwitchoverDetailSchema>

export const SwitchoverDetailListSchema = v.array(SwitchoverDetailSchema)

export type SwitchoverDetailListSchema = v.InferOutput<typeof SwitchoverDetailListSchema>

export const BlueGreenDeploymentTaskNameSchema = v.string()

export type BlueGreenDeploymentTaskNameSchema = v.InferOutput<
  typeof BlueGreenDeploymentTaskNameSchema
>

export const BlueGreenDeploymentTaskStatusSchema = v.string()

export type BlueGreenDeploymentTaskStatusSchema = v.InferOutput<
  typeof BlueGreenDeploymentTaskStatusSchema
>

export const BlueGreenDeploymentTaskSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        BlueGreenDeploymentTaskNameSchema,
        v.pipe(v.any(), v.description('The name of the blue/green deployment task.')),
      ]),
      Status: v.intersect([
        BlueGreenDeploymentTaskStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the blue/green deployment task.</p> <p>Valid Values:</p> <ul> <li> <p> <code>PENDING</code> - The resource is being prepared for deployment.</p> </li> <li> <p> <code>IN_PROGRESS</code> - The resource is being deployed.</p> </li> <li> <p> <code>COMPLETED</code> - The resource has been deployed.</p> </li> <li> <p> <code>FAILED</code> - Deployment of the resource failed.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Details about a task for a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type BlueGreenDeploymentTaskSchema = v.InferOutput<typeof BlueGreenDeploymentTaskSchema>

export const BlueGreenDeploymentTaskListSchema = v.array(BlueGreenDeploymentTaskSchema)

export type BlueGreenDeploymentTaskListSchema = v.InferOutput<
  typeof BlueGreenDeploymentTaskListSchema
>

export const BlueGreenDeploymentStatusSchema = v.string()

export type BlueGreenDeploymentStatusSchema = v.InferOutput<typeof BlueGreenDeploymentStatusSchema>

export const BlueGreenDeploymentStatusDetailsSchema = v.string()

export type BlueGreenDeploymentStatusDetailsSchema = v.InferOutput<
  typeof BlueGreenDeploymentStatusDetailsSchema
>

export const BlueGreenDeploymentSchema = v.pipe(
  v.partial(
    v.object({
      BlueGreenDeploymentIdentifier: v.intersect([
        BlueGreenDeploymentIdentifierSchema,
        v.pipe(v.any(), v.description('The unique identifier of the blue/green deployment.')),
      ]),
      BlueGreenDeploymentName: v.intersect([
        BlueGreenDeploymentNameSchema,
        v.pipe(v.any(), v.description('The user-supplied name of the blue/green deployment.')),
      ]),
      Source: v.intersect([
        DatabaseArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The source database for the blue/green deployment.</p> <p>Before switchover, the source database is the production database in the blue environment.</p>',
          ),
        ),
      ]),
      Target: v.intersect([
        DatabaseArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target database for the blue/green deployment.</p> <p>Before switchover, the target database is the clone database in the green environment.</p>',
          ),
        ),
      ]),
      SwitchoverDetails: v.intersect([
        SwitchoverDetailListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details about each source and target resource in the blue/green deployment.',
          ),
        ),
      ]),
      Tasks: v.intersect([
        BlueGreenDeploymentTaskListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Either tasks to be performed or tasks that have been completed on the target database before switchover.',
          ),
        ),
      ]),
      Status: v.intersect([
        BlueGreenDeploymentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the blue/green deployment.</p> <p>Valid Values:</p> <ul> <li> <p> <code>PROVISIONING</code> - Resources are being created in the green environment.</p> </li> <li> <p> <code>AVAILABLE</code> - Resources are available in the green environment.</p> </li> <li> <p> <code>SWITCHOVER_IN_PROGRESS</code> - The deployment is being switched from the blue environment to the green environment.</p> </li> <li> <p> <code>SWITCHOVER_COMPLETED</code> - Switchover from the blue environment to the green environment is complete.</p> </li> <li> <p> <code>INVALID_CONFIGURATION</code> - Resources in the green environment are invalid, so switchover isn't possible.</p> </li> <li> <p> <code>SWITCHOVER_FAILED</code> - Switchover was attempted but failed.</p> </li> <li> <p> <code>DELETING</code> - The blue/green deployment is being deleted.</p> </li> </ul>",
          ),
        ),
      ]),
      StatusDetails: v.intersect([
        BlueGreenDeploymentStatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Additional information about the status of the blue/green deployment.'),
        ),
      ]),
      CreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the blue/green deployment was created, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      DeleteTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the blue/green deployment was deleted, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      TagList: TagListSchema,
    }),
  ),
  v.description(
    '<p>Details about a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type BlueGreenDeploymentSchema = v.InferOutput<typeof BlueGreenDeploymentSchema>

export const CreateBlueGreenDeploymentResponseSchema = v.partial(
  v.object({ BlueGreenDeployment: BlueGreenDeploymentSchema }),
)

export type CreateBlueGreenDeploymentResponseSchema = v.InferOutput<
  typeof CreateBlueGreenDeploymentResponseSchema
>

export const SourceDatabaseNotSupportedFaultSchema = v.any()

export type SourceDatabaseNotSupportedFaultSchema = v.InferOutput<
  typeof SourceDatabaseNotSupportedFaultSchema
>

export const SourceClusterNotSupportedFaultSchema = v.any()

export type SourceClusterNotSupportedFaultSchema = v.InferOutput<
  typeof SourceClusterNotSupportedFaultSchema
>

export const BlueGreenDeploymentAlreadyExistsFaultSchema = v.any()

export type BlueGreenDeploymentAlreadyExistsFaultSchema = v.InferOutput<
  typeof BlueGreenDeploymentAlreadyExistsFaultSchema
>

export const DBClusterParameterGroupNotFoundFaultSchema = v.any()

export type DBClusterParameterGroupNotFoundFaultSchema = v.InferOutput<
  typeof DBClusterParameterGroupNotFoundFaultSchema
>

export const InstanceQuotaExceededFaultSchema = v.any()

export type InstanceQuotaExceededFaultSchema = v.InferOutput<
  typeof InstanceQuotaExceededFaultSchema
>

export const DBClusterQuotaExceededFaultSchema = v.any()

export type DBClusterQuotaExceededFaultSchema = v.InferOutput<
  typeof DBClusterQuotaExceededFaultSchema
>

export const CharacterSetSchema = v.pipe(
  v.partial(
    v.object({
      CharacterSetName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the character set.')),
      ]),
      CharacterSetDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the character set.')),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the action <code>DescribeDBEngineVersions</code>.',
  ),
)

export type CharacterSetSchema = v.InferOutput<typeof CharacterSetSchema>

export const CustomDBEngineVersionAMISchema = v.pipe(
  v.partial(
    v.object({
      ImageId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A value that indicates the ID of the AMI.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates the status of a custom engine version (CEV).'),
        ),
      ]),
    }),
  ),
  v.description('A value that indicates the AMI information.'),
)

export type CustomDBEngineVersionAMISchema = v.InferOutput<typeof CustomDBEngineVersionAMISchema>

export const SupportedCharacterSetsListSchema = v.array(v.intersect([CharacterSetSchema, v.any()]))

export type SupportedCharacterSetsListSchema = v.InferOutput<
  typeof SupportedCharacterSetsListSchema
>

export const EngineModeListSchema = v.array(StringSchema)

export type EngineModeListSchema = v.InferOutput<typeof EngineModeListSchema>

export const BooleanOptionalSchema = v.boolean()

export type BooleanOptionalSchema = v.InferOutput<typeof BooleanOptionalSchema>

export const UpgradeTargetSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the upgrade target database engine.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version number of the upgrade target database engine.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the database engine that a DB instance can be upgraded to.',
          ),
        ),
      ]),
      AutoUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the target version is applied to any source DB instances that have <code>AutoMinorVersionUpgrade</code> set to true.',
          ),
        ),
      ]),
      IsMajorVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether upgrading to the target version requires upgrading the major version of the database engine.',
          ),
        ),
      ]),
      SupportedEngineModes: v.intersect([
        EngineModeListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the supported DB engine modes for the target engine version.'),
        ),
      ]),
      SupportsParallelQuery: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Aurora parallel query with the target engine version.',
          ),
        ),
      ]),
      SupportsGlobalDatabases: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Aurora global databases with the target engine version.',
          ),
        ),
      ]),
      SupportsBabelfish: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Babelfish for Aurora PostgreSQL with the target engine version.',
          ),
        ),
      ]),
      SupportsLocalWriteForwarding: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the target engine version supports forwarding write operations from reader DB instances to the writer DB instance in the DB cluster. By default, write operations aren't allowed on reader DB instances.</p> <p>Valid for: Aurora DB clusters only</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The version of the database engine that a DB instance can be upgraded to.'),
)

export type UpgradeTargetSchema = v.InferOutput<typeof UpgradeTargetSchema>

export const ValidUpgradeTargetListSchema = v.array(v.intersect([UpgradeTargetSchema, v.any()]))

export type ValidUpgradeTargetListSchema = v.InferOutput<typeof ValidUpgradeTargetListSchema>

export const TimezoneSchema = v.pipe(
  v.partial(
    v.object({
      TimezoneName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the time zone.')),
      ]),
    }),
  ),
  v.description(
    'A time zone associated with a <code>DBInstance</code> or a <code>DBSnapshot</code>. This data type is an element in the response to the <code>DescribeDBInstances</code>, the <code>DescribeDBSnapshots</code>, and the <code>DescribeDBEngineVersions</code> actions.',
  ),
)

export type TimezoneSchema = v.InferOutput<typeof TimezoneSchema>

export const SupportedTimezonesListSchema = v.array(v.intersect([TimezoneSchema, v.any()]))

export type SupportedTimezonesListSchema = v.InferOutput<typeof SupportedTimezonesListSchema>

export const LogTypeListSchema = v.array(StringSchema)

export type LogTypeListSchema = v.InferOutput<typeof LogTypeListSchema>

export const FeatureNameListSchema = v.array(StringSchema)

export type FeatureNameListSchema = v.InferOutput<typeof FeatureNameListSchema>

export const CustomDBEngineVersionManifestSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(1),
  v.maxCodePoints(51000),
)

export type CustomDBEngineVersionManifestSchema = v.InferOutput<
  typeof CustomDBEngineVersionManifestSchema
>

export const CACertificateIdentifiersListSchema = v.array(StringSchema)

export type CACertificateIdentifiersListSchema = v.InferOutput<
  typeof CACertificateIdentifiersListSchema
>

export const DBEngineVersionSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the database engine.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version number of the database engine.')),
      ]),
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the DB parameter group family for the database engine.'),
        ),
      ]),
      DBEngineDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the database engine.')),
      ]),
      DBEngineVersionDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the database engine version.')),
      ]),
      DefaultCharacterSet: v.intersect([
        CharacterSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "The default character set for new instances of this engine version, if the <code>CharacterSetName</code> parameter of the CreateDBInstance API isn't specified.",
          ),
        ),
      ]),
      Image: v.intersect([
        CustomDBEngineVersionAMISchema,
        v.pipe(v.any(), v.description('The EC2 image')),
      ]),
      DBEngineMediaType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the source media provider of the AMI based on the usage operation. Applicable for RDS Custom for SQL Server.',
          ),
        ),
      ]),
      SupportedCharacterSets: v.intersect([
        SupportedCharacterSetsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the character sets supported by this engine for the <code>CharacterSetName</code> parameter of the <code>CreateDBInstance</code> operation.',
          ),
        ),
      ]),
      SupportedNcharCharacterSets: v.intersect([
        SupportedCharacterSetsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the character sets supported by the Oracle DB engine for the <code>NcharCharacterSetName</code> parameter of the <code>CreateDBInstance</code> operation.',
          ),
        ),
      ]),
      ValidUpgradeTarget: v.intersect([
        ValidUpgradeTargetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of engine versions that this database engine version can be upgraded to.',
          ),
        ),
      ]),
      SupportedTimezones: v.intersect([
        SupportedTimezonesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the time zones supported by this engine for the <code>Timezone</code> parameter of the <code>CreateDBInstance</code> action.',
          ),
        ),
      ]),
      ExportableLogTypes: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The types of logs that the database engine has available for export to CloudWatch Logs.',
          ),
        ),
      ]),
      SupportsLogExportsToCloudwatchLogs: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the engine version supports exporting the log types specified by ExportableLogTypes to CloudWatch Logs.',
          ),
        ),
      ]),
      SupportsReadReplica: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the database engine version supports read replicas.'),
        ),
      ]),
      SupportedEngineModes: v.intersect([
        EngineModeListSchema,
        v.pipe(v.any(), v.description('A list of the supported DB engine modes.')),
      ]),
      SupportedFeatureNames: v.intersect([
        FeatureNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of features supported by the DB engine.</p> <p>The supported features vary by DB engine and DB engine version.</p> <p>To determine the supported features for a specific DB engine and DB engine version using the CLI, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine &lt;engine_name&gt; --engine-version &lt;engine_version&gt;</code> </p> <p>For example, to determine the supported features for RDS for PostgreSQL version 13.3 using the CLI, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine postgres --engine-version 13.3</code> </p> <p>The supported features are listed under <code>SupportedFeatureNames</code> in the output.</p>',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the DB engine version, either <code>available</code> or <code>deprecated</code>.',
          ),
        ),
      ]),
      SupportsParallelQuery: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Aurora parallel query with a specific DB engine version.',
          ),
        ),
      ]),
      SupportsGlobalDatabases: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Aurora global databases with a specific DB engine version.',
          ),
        ),
      ]),
      MajorEngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The major engine version of the CEV.')),
      ]),
      DatabaseInstallationFilesS3BucketName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon S3 bucket that contains your database installation files.',
          ),
        ),
      ]),
      DatabaseInstallationFilesS3Prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 directory that contains the database installation files. If not specified, then no prefix is assumed.',
          ),
        ),
      ]),
      DBEngineVersionArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the custom engine version.')),
      ]),
      KMSKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services KMS key identifier for an encrypted CEV. This parameter is required for RDS Custom, but optional for Amazon RDS.',
          ),
        ),
      ]),
      CreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The creation time of the DB engine version.')),
      ]),
      TagList: TagListSchema,
      SupportsBabelfish: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the engine version supports Babelfish for Aurora PostgreSQL.',
          ),
        ),
      ]),
      CustomDBEngineVersionManifest: v.intersect([
        CustomDBEngineVersionManifestSchema,
        v.pipe(
          v.any(),
          v.description(
            'JSON string that lists the installation files and parameters that RDS Custom uses to create a custom engine version (CEV). RDS Custom applies the patches in the order in which they\'re listed in the manifest. You can set the Oracle home, Oracle base, and UNIX/Linux user and group using the installation parameters. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.preparing.html#custom-cev.preparing.manifest.fields">JSON fields in the CEV manifest</a> in the <i>Amazon RDS User Guide</i>. ',
          ),
        ),
      ]),
      SupportsCertificateRotationWithoutRestart: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the engine version supports rotating the server certificate without rebooting the DB instance.',
          ),
        ),
      ]),
      SupportedCACertificateIdentifiers: v.intersect([
        CACertificateIdentifiersListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the supported CA certificate identifiers.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
      SupportsLocalWriteForwarding: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the DB engine version supports forwarding write operations from reader DB instances to the writer DB instance in the DB cluster. By default, write operations aren't allowed on reader DB instances.</p> <p>Valid for: Aurora DB clusters only</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the action <code>DescribeDBEngineVersions</code>.',
  ),
)

export type DBEngineVersionSchema = v.InferOutput<typeof DBEngineVersionSchema>

export const CustomDBEngineVersionAlreadyExistsFaultSchema = v.any()

export type CustomDBEngineVersionAlreadyExistsFaultSchema = v.InferOutput<
  typeof CustomDBEngineVersionAlreadyExistsFaultSchema
>

export const CustomDBEngineVersionQuotaExceededFaultSchema = v.any()

export type CustomDBEngineVersionQuotaExceededFaultSchema = v.InferOutput<
  typeof CustomDBEngineVersionQuotaExceededFaultSchema
>

export const Ec2ImagePropertiesNotSupportedFaultSchema = v.any()

export type Ec2ImagePropertiesNotSupportedFaultSchema = v.InferOutput<
  typeof Ec2ImagePropertiesNotSupportedFaultSchema
>

export const CreateCustomDBEngineVersionFaultSchema = v.any()

export type CreateCustomDBEngineVersionFaultSchema = v.InferOutput<
  typeof CreateCustomDBEngineVersionFaultSchema
>

export const DBClusterOptionGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterOptionGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the DB cluster option group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the status of the DB cluster option group.')),
      ]),
    }),
  ),
  v.description('Contains status information for a DB cluster option group.'),
)

export type DBClusterOptionGroupStatusSchema = v.InferOutput<
  typeof DBClusterOptionGroupStatusSchema
>

export const DBClusterOptionGroupMembershipsSchema = v.array(
  v.intersect([DBClusterOptionGroupStatusSchema, v.any()]),
)

export type DBClusterOptionGroupMembershipsSchema = v.InferOutput<
  typeof DBClusterOptionGroupMembershipsSchema
>

export const ReadReplicaIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type ReadReplicaIdentifierListSchema = v.InferOutput<typeof ReadReplicaIdentifierListSchema>

export const DBClusterMemberSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the instance identifier for this member of the DB cluster.'),
        ),
      ]),
      IsClusterWriter: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Value that is <code>true</code> if the cluster member is the primary instance for the DB cluster and <code>false</code> otherwise.',
          ),
        ),
      ]),
      DBClusterParameterGroupStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the status of the DB cluster parameter group for this member of the DB cluster.',
          ),
        ),
      ]),
      PromotionTier: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies the order in which an Aurora Replica is promoted to the primary instance after a failure of the existing primary instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.FaultTolerance"> Fault Tolerance for an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about an instance that is part of a DB cluster.'),
)

export type DBClusterMemberSchema = v.InferOutput<typeof DBClusterMemberSchema>

export const DBClusterMemberListSchema = v.array(v.intersect([DBClusterMemberSchema, v.any()]))

export type DBClusterMemberListSchema = v.InferOutput<typeof DBClusterMemberListSchema>

export const DBClusterRoleSchema = v.pipe(
  v.partial(
    v.object({
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the state of association between the IAM role and the DB cluster. The Status property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - the IAM role ARN is associated with the DB cluster and can be used to access other Amazon Web Services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - the IAM role ARN is being associated with the DB cluster.</p> </li> <li> <p> <code>INVALID</code> - the IAM role ARN is associated with the DB cluster, but the DB cluster is unable to assume the IAM role in order to access other Amazon Web Services on your behalf.</p> </li> </ul>',
          ),
        ),
      ]),
      FeatureName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the feature associated with the Amazon Web Services Identity and Access Management (IAM) role. For information about supported feature names, see <a>DBEngineVersion</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an Amazon Web Services Identity and Access Management (IAM) role that is associated with a DB cluster.',
  ),
)

export type DBClusterRoleSchema = v.InferOutput<typeof DBClusterRoleSchema>

export const DBClusterRolesSchema = v.array(v.intersect([DBClusterRoleSchema, v.any()]))

export type DBClusterRolesSchema = v.InferOutput<typeof DBClusterRolesSchema>

export const LongOptionalSchema = v.pipe(v.number(), v.integer())

export type LongOptionalSchema = v.InferOutput<typeof LongOptionalSchema>

export const ScalingConfigurationInfoSchema = v.pipe(
  v.partial(
    v.object({
      MinCapacity: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.',
          ),
        ),
      ]),
      MaxCapacity: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.',
          ),
        ),
      ]),
      AutoPause: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether automatic pause is allowed for the Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>When the value is set to false for an Aurora Serverless v1 DB cluster, the DB cluster automatically resumes.</p>',
          ),
        ),
      ]),
      SecondsUntilAutoPause: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The remaining amount of time, in seconds, before the Aurora DB cluster in <code>serverless</code> mode is paused. A DB cluster can be paused only when it's idle (it has no connections).",
          ),
        ),
      ]),
      TimeoutAction: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The action that occurs when Aurora times out while attempting to change the capacity of an Aurora Serverless v1 cluster. The value is either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code>, the default, sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code> ignores the capacity change if a scaling point isn't found in the timeout period.</p>",
          ),
        ),
      ]),
      SecondsBeforeTimeout: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of seconds before scaling times out. What happens when an attempted scaling action times out is determined by the <code>TimeoutAction</code> setting.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The scaling configuration for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type ScalingConfigurationInfoSchema = v.InferOutput<typeof ScalingConfigurationInfoSchema>

export const ActivityStreamModeSchema = v.picklist(['sync', 'async'])

export type ActivityStreamModeSchema = v.InferOutput<typeof ActivityStreamModeSchema>

export const ActivityStreamStatusSchema = v.picklist(['stopped', 'starting', 'started', 'stopping'])

export type ActivityStreamStatusSchema = v.InferOutput<typeof ActivityStreamStatusSchema>

export const DomainMembershipSchema = v.pipe(
  v.partial(
    v.object({
      Domain: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the Active Directory Domain.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the Active Directory Domain membership for the DB instance or cluster. Values include <code>joined</code>, <code>pending-join</code>, <code>failed</code>, and so on.',
          ),
        ),
      ]),
      FQDN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The fully qualified domain name (FQDN) of the Active Directory Domain.'),
        ),
      ]),
      IAMRoleName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the IAM role used when making API calls to the Directory Service.',
          ),
        ),
      ]),
      OU: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Active Directory organizational unit for the DB instance or cluster.'),
        ),
      ]),
      AuthSecretArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN for the Secrets Manager secret with the credentials for the user that's a member of the domain.",
          ),
        ),
      ]),
      DnsIps: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IPv4 DNS IP addresses of the primary and secondary Active Directory domain controllers.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An Active Directory Domain membership record associated with the DB instance or cluster.',
  ),
)

export type DomainMembershipSchema = v.InferOutput<typeof DomainMembershipSchema>

export const DomainMembershipListSchema = v.array(v.intersect([DomainMembershipSchema, v.any()]))

export type DomainMembershipListSchema = v.InferOutput<typeof DomainMembershipListSchema>

export const WriteForwardingStatusSchema = v.picklist([
  'enabled',
  'disabled',
  'enabling',
  'disabling',
  'unknown',
])

export type WriteForwardingStatusSchema = v.InferOutput<typeof WriteForwardingStatusSchema>

export const PendingCloudwatchLogsExportsSchema = v.pipe(
  v.partial(
    v.object({
      LogTypesToEnable: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Log types that are in the process of being deactivated. After they are deactivated, these log types aren't exported to CloudWatch Logs.",
          ),
        ),
      ]),
      LogTypesToDisable: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Log types that are in the process of being enabled. After they are enabled, these log types are exported to CloudWatch Logs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of the log types whose configuration is still pending. In other words, these log types are in the process of being activated or deactivated.',
  ),
)

export type PendingCloudwatchLogsExportsSchema = v.InferOutput<
  typeof PendingCloudwatchLogsExportsSchema
>

export const ClusterPendingModifiedValuesSchema = v.pipe(
  v.partial(
    v.object({
      PendingCloudwatchLogsExports: PendingCloudwatchLogsExportsSchema,
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DBClusterIdentifier value for the DB cluster.')),
      ]),
      MasterUserPassword: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The master credentials for the DB cluster.')),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database engine version.')),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The number of days for which automatic DB snapshots are retained.'),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The allocated storage size in gibibytes (GiB) for all database engines except Amazon Aurora. For Aurora, <code>AllocatedStorage</code> always returns 1, because Aurora DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
          ),
        ),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Provisioned IOPS (I/O operations per second) value. This setting is only for non-Aurora Multi-AZ DB clusters.',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The storage type for the DB cluster.')),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <code>ModifyDBCluster</code> operation and contains changes that will be applied during the next maintenance window.',
  ),
)

export type ClusterPendingModifiedValuesSchema = v.InferOutput<
  typeof ClusterPendingModifiedValuesSchema
>

export const DoubleOptionalSchema = v.number()

export type DoubleOptionalSchema = v.InferOutput<typeof DoubleOptionalSchema>

export const ServerlessV2ScalingConfigurationInfoSchema = v.pipe(
  v.partial(
    v.object({
      MinCapacity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
          ),
        ),
      ]),
      MaxCapacity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The scaling configuration for an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type ServerlessV2ScalingConfigurationInfoSchema = v.InferOutput<
  typeof ServerlessV2ScalingConfigurationInfoSchema
>

export const MasterUserSecretSchema = v.pipe(
  v.partial(
    v.object({
      SecretArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the secret.')),
      ]),
      SecretStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The status of the secret.</p> <p>The possible status values include the following:</p> <ul> <li> <p> <code>creating</code> - The secret is being created.</p> </li> <li> <p> <code>active</code> - The secret is available for normal use and rotation.</p> </li> <li> <p> <code>rotating</code> - The secret is being rotated.</p> </li> <li> <p> <code>impaired</code> - The secret can be used to access database credentials, but it can't be rotated. A secret might have this status if, for example, permissions are changed so that RDS can no longer access either the secret or the KMS key for the secret.</p> <p>When a secret has this status, you can correct the condition that caused the status. Alternatively, modify the DB instance to turn off automatic management of database credentials, and then modify the DB instance again to turn on automatic management of database credentials.</p> </li> </ul>",
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services KMS key identifier that is used to encrypt the secret.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the secret managed by RDS in Amazon Web Services Secrets Manager for the master user password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p>',
  ),
)

export type MasterUserSecretSchema = v.InferOutput<typeof MasterUserSecretSchema>

export const LocalWriteForwardingStatusSchema = v.picklist([
  'enabled',
  'disabled',
  'enabling',
  'disabling',
  'requested',
])

export type LocalWriteForwardingStatusSchema = v.InferOutput<
  typeof LocalWriteForwardingStatusSchema
>

export const DBClusterSchema = v.pipe(
  v.partial(
    v.object({
      AllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "For all database engines except Amazon Aurora, <code>AllocatedStorage</code> specifies the allocated storage size in gibibytes (GiB). For Aurora, <code>AllocatedStorage</code> always returns 1, because Aurora DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
          ),
        ),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of Availability Zones (AZs) where instances in the DB cluster can be created.',
          ),
        ),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The number of days for which automatic DB snapshots are retained.'),
        ),
      ]),
      CharacterSetName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, specifies the name of the character set that this cluster is associated with.',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the initial database that was specified for the DB cluster when it was created, if one was provided. This same name is returned for the life of the DB cluster.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-supplied identifier for the DB cluster. This identifier is the unique key that identifies a DB cluster.',
          ),
        ),
      ]),
      DBClusterParameterGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the DB cluster parameter group for the DB cluster.'),
        ),
      ]),
      DBSubnetGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the subnet group associated with the DB cluster, including the name, description, and subnets in the subnet group.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current state of this DB cluster.')),
      ]),
      AutomaticRestartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The time when a stopped DB cluster is restarted automatically.'),
        ),
      ]),
      PercentProgress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The progress of the operation as a percentage.')),
      ]),
      EarliestRestorableTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The earliest time to which a database can be restored with point-in-time restore.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The connection endpoint for the primary instance of the DB cluster.'),
        ),
      ]),
      ReaderEndpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The reader endpoint for the DB cluster. The reader endpoint for a DB cluster load-balances connections across the Aurora Replicas that are available in a DB cluster. As clients request new connections to the reader endpoint, Aurora distributes the connection requests among the Aurora Replicas in the DB cluster. This functionality can help balance your read workload across multiple Aurora Replicas in your DB cluster.</p> <p>If a failover occurs, and the Aurora Replica that you are connected to is promoted to be the primary instance, your connection is dropped. To continue sending your read workload to other Aurora Replicas in the cluster, you can then reconnect to the reader endpoint.</p>',
          ),
        ),
      ]),
      CustomEndpoints: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The custom endpoints associated with the DB cluster.')),
      ]),
      MultiAZ: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the DB cluster has instances in multiple Availability Zones.',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database engine used for this DB cluster.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the database engine.')),
      ]),
      LatestRestorableTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latest time to which a database can be restored with point-in-time restore.',
          ),
        ),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The port that the database engine is listening on.')),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The master username for the DB cluster.')),
      ]),
      DBClusterOptionGroupMemberships: v.intersect([
        DBClusterOptionGroupMembershipsSchema,
        v.pipe(v.any(), v.description('The list of option group memberships for this DB cluster.')),
      ]),
      PreferredBackupWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
          ),
        ),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      ReplicationSourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the source DB cluster if this DB cluster is a read replica.',
          ),
        ),
      ]),
      ReadReplicaIdentifiers: v.intersect([
        ReadReplicaIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains one or more identifiers of the read replicas associated with this DB cluster.',
          ),
        ),
      ]),
      DBClusterMembers: v.intersect([
        DBClusterMemberListSchema,
        v.pipe(v.any(), v.description('The list of DB instances that make up the DB cluster.')),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description('The list of VPC security groups that the DB cluster belongs to.'),
        ),
      ]),
      HostedZoneId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID that Amazon Route 53 assigns when you create a hosted zone.'),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether the DB cluster is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>StorageEncrypted</code> is enabled, the Amazon Web Services KMS key identifier for the encrypted DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          ),
        ),
      ]),
      DbClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region-unique, immutable identifier for the DB cluster. This identifier is found in Amazon Web Services CloudTrail log entries whenever the KMS key for the DB cluster is accessed.',
          ),
        ),
      ]),
      DBClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB cluster.')),
      ]),
      AssociatedRoles: v.intersect([
        DBClusterRolesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the Amazon Web Services Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other Amazon Web Services on your behalf.',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
          ),
        ),
      ]),
      CloneGroupId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the clone group with which the DB cluster is associated.'),
        ),
      ]),
      ClusterCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the DB cluster was created, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      EarliestBacktrackTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The earliest time to which a DB cluster can be backtracked.'),
        ),
      ]),
      BacktrackWindow: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The target backtrack window, in seconds. If this value is set to <code>0</code>, backtracking is disabled for the DB cluster. Otherwise, backtracking is enabled.',
          ),
        ),
      ]),
      BacktrackConsumedChangeRecords: v.intersect([
        LongOptionalSchema,
        v.pipe(v.any(), v.description('The number of change records stored for Backtrack.')),
      ]),
      EnabledCloudwatchLogsExports: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of log types that this DB cluster is configured to export to CloudWatch Logs.</p> <p>Log types vary by DB engine. For information about the log types for each DB engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html">Amazon RDS Database Log Files</a> in the <i>Amazon Aurora User Guide.</i> </p>',
          ),
        ),
      ]),
      Capacity: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current capacity of an Aurora Serverless v1 DB cluster. The capacity is <code>0</code> (zero) when the cluster is paused.</p> <p>For more information about Aurora Serverless v1, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
      EngineMode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DB engine mode of the DB cluster, either <code>provisioned</code> or <code>serverless</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBCluster.html"> CreateDBCluster</a>.</p>',
          ),
        ),
      ]),
      ScalingConfigurationInfo: ScalingConfigurationInfoSchema,
      DeletionProtection: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled.",
          ),
        ),
      ]),
      HttpEndpointEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the HTTP endpoint for an Aurora Serverless v1 DB cluster is enabled.</p> <p>When enabled, the HTTP endpoint provides a connectionless web service API for running SQL queries on the Aurora Serverless v1 DB cluster. You can also query your database from inside the RDS console with the query editor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
      ActivityStreamMode: v.intersect([
        ActivityStreamModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The mode of the database activity stream. Database events such as a change or access generate an activity stream event. The database session can handle these events either synchronously or asynchronously.',
          ),
        ),
      ]),
      ActivityStreamStatus: v.intersect([
        ActivityStreamStatusSchema,
        v.pipe(v.any(), v.description('The status of the database activity stream.')),
      ]),
      ActivityStreamKmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services KMS key identifier used for encrypting messages in the database activity stream.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          ),
        ),
      ]),
      ActivityStreamKinesisStreamName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Kinesis data stream used for the database activity stream.',
          ),
        ),
      ]),
      CopyTagsToSnapshot: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether tags are copied from the DB cluster to snapshots of the DB cluster.',
          ),
        ),
      ]),
      CrossAccountClone: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the DB cluster is a clone of a DB cluster owned by a different Amazon Web Services account.',
          ),
        ),
      ]),
      DomainMemberships: v.intersect([
        DomainMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Active Directory Domain membership records associated with the DB cluster.',
          ),
        ),
      ]),
      TagList: TagListSchema,
      GlobalWriteForwardingStatus: v.intersect([
        WriteForwardingStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of write forwarding for a secondary cluster in an Aurora global database.',
          ),
        ),
      ]),
      GlobalWriteForwardingRequested: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether write forwarding is enabled for a secondary cluster in an Aurora global database. Because write forwarding takes time to enable, check the value of <code>GlobalWriteForwardingStatus</code> to confirm that the request has completed before using the write forwarding feature for this cluster.',
          ),
        ),
      ]),
      PendingModifiedValues: v.intersect([
        ClusterPendingModifiedValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about pending changes to the DB cluster. This information is returned only when there are pending changes. Specific changes are identified by subelements.',
          ),
        ),
      ]),
      DBClusterInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the compute and memory capacity class of the DB instance.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The storage type associated with the DB cluster.')),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Provisioned IOPS (I/O operations per second) value.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
      PubliclyAccessible: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the DB cluster is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB cluster isn't publicly accessible, it is an internal DB cluster with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBCluster</a>.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>",
          ),
        ),
      ]),
      AutoMinorVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether minor version patches are applied automatically.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
      MonitoringInterval: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB cluster.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
      MonitoringRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
      PerformanceInsightsEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether Performance Insights is enabled for the DB cluster.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
      PerformanceInsightsKMSKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
      PerformanceInsightsRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days to retain Performance Insights data.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p>',
          ),
        ),
      ]),
      ServerlessV2ScalingConfiguration: ServerlessV2ScalingConfigurationInfoSchema,
      NetworkType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB instance.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>This setting is only for Aurora DB clusters.</p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          ),
        ),
      ]),
      DBSystemId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
      MasterUserSecret: v.intersect([
        MasterUserSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The secret managed by RDS in Amazon Web Services Secrets Manager for the master user password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p>',
          ),
        ),
      ]),
      IOOptimizedNextAllowedModificationTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The next time you can modify the DB cluster to use the <code>aurora-iopt1</code> storage type.</p> <p>This setting is only for Aurora DB clusters.</p>',
          ),
        ),
      ]),
      LocalWriteForwardingStatus: v.intersect([
        LocalWriteForwardingStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether an Aurora DB cluster has in-cluster write forwarding enabled, not enabled, requested, or is in the process of enabling it.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon Aurora DB cluster or Multi-AZ DB cluster.</p> <p>For an Amazon Aurora DB cluster, this data type is used as a response element in the operations <code>CreateDBCluster</code>, <code>DeleteDBCluster</code>, <code>DescribeDBClusters</code>, <code>FailoverDBCluster</code>, <code>ModifyDBCluster</code>, <code>PromoteReadReplicaDBCluster</code>, <code>RestoreDBClusterFromS3</code>, <code>RestoreDBClusterFromSnapshot</code>, <code>RestoreDBClusterToPointInTime</code>, <code>StartDBCluster</code>, and <code>StopDBCluster</code>.</p> <p>For a Multi-AZ DB cluster, this data type is used as a response element in the operations <code>CreateDBCluster</code>, <code>DeleteDBCluster</code>, <code>DescribeDBClusters</code>, <code>FailoverDBCluster</code>, <code>ModifyDBCluster</code>, <code>RebootDBCluster</code>, <code>RestoreDBClusterFromSnapshot</code>, and <code>RestoreDBClusterToPointInTime</code>.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ deployments with two readable standby DB instances</a> in the <i>Amazon RDS User Guide.</i> </p>',
  ),
)

export type DBClusterSchema = v.InferOutput<typeof DBClusterSchema>

export const CreateDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type CreateDBClusterResultSchema = v.InferOutput<typeof CreateDBClusterResultSchema>

export const DBClusterAlreadyExistsFaultSchema = v.any()

export type DBClusterAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBClusterAlreadyExistsFaultSchema
>

export const InsufficientStorageClusterCapacityFaultSchema = v.any()

export type InsufficientStorageClusterCapacityFaultSchema = v.InferOutput<
  typeof InsufficientStorageClusterCapacityFaultSchema
>

export const StorageQuotaExceededFaultSchema = v.any()

export type StorageQuotaExceededFaultSchema = v.InferOutput<typeof StorageQuotaExceededFaultSchema>

export const DBSubnetGroupNotFoundFaultSchema = v.any()

export type DBSubnetGroupNotFoundFaultSchema = v.InferOutput<
  typeof DBSubnetGroupNotFoundFaultSchema
>

export const InvalidVPCNetworkStateFaultSchema = v.any()

export type InvalidVPCNetworkStateFaultSchema = v.InferOutput<
  typeof InvalidVPCNetworkStateFaultSchema
>

export const InvalidDBSubnetGroupStateFaultSchema = v.any()

export type InvalidDBSubnetGroupStateFaultSchema = v.InferOutput<
  typeof InvalidDBSubnetGroupStateFaultSchema
>

export const InvalidSubnetSchema = v.any()

export type InvalidSubnetSchema = v.InferOutput<typeof InvalidSubnetSchema>

export const DBSubnetGroupDoesNotCoverEnoughAZsSchema = v.any()

export type DBSubnetGroupDoesNotCoverEnoughAZsSchema = v.InferOutput<
  typeof DBSubnetGroupDoesNotCoverEnoughAZsSchema
>

export const GlobalClusterNotFoundFaultSchema = v.any()

export type GlobalClusterNotFoundFaultSchema = v.InferOutput<
  typeof GlobalClusterNotFoundFaultSchema
>

export const InvalidGlobalClusterStateFaultSchema = v.any()

export type InvalidGlobalClusterStateFaultSchema = v.InferOutput<
  typeof InvalidGlobalClusterStateFaultSchema
>

export const DomainNotFoundFaultSchema = v.any()

export type DomainNotFoundFaultSchema = v.InferOutput<typeof DomainNotFoundFaultSchema>

export const DBClusterEndpointSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterEndpointIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
          ),
        ),
      ]),
      DBClusterEndpointResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique system-generated identifier for an endpoint. It remains the same for the whole life of the endpoint.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS address of the endpoint.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the endpoint. One of: <code>creating</code>, <code>available</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>. The <code>inactive</code> state applies to an endpoint that can't be used for a certain kind of cluster, such as a <code>writer</code> endpoint for a read-only secondary cluster in a global database.",
          ),
        ),
      ]),
      EndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>CUSTOM</code>.',
          ),
        ),
      ]),
      CustomEndpointType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type associated with a custom endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
          ),
        ),
      ]),
      StaticMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of DB instance identifiers that are part of the custom endpoint group.',
          ),
        ),
      ]),
      ExcludedMembers: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
          ),
        ),
      ]),
      DBClusterEndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the endpoint.')),
      ]),
    }),
  ),
  v.description(
    '<p>This data type represents the information you need to connect to an Amazon Aurora DB cluster. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBClusterEndpoint</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>ModifyDBClusterEndpoint</code> </p> </li> <li> <p> <code>DeleteDBClusterEndpoint</code> </p> </li> </ul> <p>For the data structure that represents Amazon RDS DB instance endpoints, see <code>Endpoint</code>.</p>',
  ),
)

export type DBClusterEndpointSchema = v.InferOutput<typeof DBClusterEndpointSchema>

export const DBClusterEndpointQuotaExceededFaultSchema = v.any()

export type DBClusterEndpointQuotaExceededFaultSchema = v.InferOutput<
  typeof DBClusterEndpointQuotaExceededFaultSchema
>

export const DBClusterEndpointAlreadyExistsFaultSchema = v.any()

export type DBClusterEndpointAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBClusterEndpointAlreadyExistsFaultSchema
>

export const CreateDBClusterParameterGroupResultSchema = v.partial(
  v.object({ DBClusterParameterGroup: DBClusterParameterGroupSchema }),
)

export type CreateDBClusterParameterGroupResultSchema = v.InferOutput<
  typeof CreateDBClusterParameterGroupResultSchema
>

export const CreateDBClusterSnapshotResultSchema = v.partial(
  v.object({ DBClusterSnapshot: DBClusterSnapshotSchema }),
)

export type CreateDBClusterSnapshotResultSchema = v.InferOutput<
  typeof CreateDBClusterSnapshotResultSchema
>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the DNS address of the DB instance.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the port that the database engine is listening on.'),
        ),
      ]),
      HostedZoneId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the ID that Amazon Route 53 assigns when you create a hosted zone.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>This data type represents the information you need to connect to an Amazon RDS DB instance. This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DeleteDBInstance</code> </p> </li> </ul> <p>For the data structure that represents Amazon Aurora DB cluster endpoints, see <code>DBClusterEndpoint</code>.</p>',
  ),
)

export type EndpointSchema = v.InferOutput<typeof EndpointSchema>

export const DBParameterGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      DBParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB parameter group.')),
      ]),
      ParameterApplyStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of parameter updates.')),
      ]),
    }),
  ),
  v.description(
    '<p>The status of the DB parameter group.</p> <p>This data type is used as a response element in the following actions:</p> <ul> <li> <p> <code>CreateDBInstance</code> </p> </li> <li> <p> <code>CreateDBInstanceReadReplica</code> </p> </li> <li> <p> <code>DeleteDBInstance</code> </p> </li> <li> <p> <code>ModifyDBInstance</code> </p> </li> <li> <p> <code>RebootDBInstance</code> </p> </li> <li> <p> <code>RestoreDBInstanceFromDBSnapshot</code> </p> </li> </ul>',
  ),
)

export type DBParameterGroupStatusSchema = v.InferOutput<typeof DBParameterGroupStatusSchema>

export const DBParameterGroupStatusListSchema = v.array(
  v.intersect([DBParameterGroupStatusSchema, v.any()]),
)

export type DBParameterGroupStatusListSchema = v.InferOutput<
  typeof DBParameterGroupStatusListSchema
>

export const AvailabilityZoneSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Availability Zone.')),
      ]),
    }),
  ),
  v.description(
    '<p>Contains Availability Zone information.</p> <p>This data type is used as an element in the <code>OrderableDBInstanceOption</code> data type.</p>',
  ),
)

export type AvailabilityZoneSchema = v.InferOutput<typeof AvailabilityZoneSchema>

export const OutpostSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Outpost.')),
      ]),
    }),
  ),
  v.description(
    '<p>A data type that represents an Outpost.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide.</i> </p>',
  ),
)

export type OutpostSchema = v.InferOutput<typeof OutpostSchema>

export const SubnetSchema = v.pipe(
  v.partial(
    v.object({
      SubnetIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the subnet.')),
      ]),
      SubnetAvailabilityZone: AvailabilityZoneSchema,
      SubnetOutpost: v.intersect([
        OutpostSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the subnet is associated with an Outpost, this value specifies the Outpost.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
      SubnetStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the subnet.')),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element for the <code>DescribeDBSubnetGroups</code> operation.',
  ),
)

export type SubnetSchema = v.InferOutput<typeof SubnetSchema>

export const SubnetListSchema = v.array(v.intersect([SubnetSchema, v.any()]))

export type SubnetListSchema = v.InferOutput<typeof SubnetListSchema>

export const DBSubnetGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB subnet group.')),
      ]),
      DBSubnetGroupDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the description of the DB subnet group.')),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the VpcId of the DB subnet group.')),
      ]),
      SubnetGroupStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the status of the DB subnet group.')),
      ]),
      Subnets: v.intersect([
        SubnetListSchema,
        v.pipe(v.any(), v.description('Contains a list of <code>Subnet</code> elements.')),
      ]),
      DBSubnetGroupArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB subnet group.')),
      ]),
      SupportedNetworkTypes: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB subnet group.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon RDS DB subnet group.</p> <p>This data type is used as a response element in the <code>DescribeDBSubnetGroups</code> action.</p>',
  ),
)

export type DBSubnetGroupSchema = v.InferOutput<typeof DBSubnetGroupSchema>

export const AutomationModeSchema = v.picklist(['full', 'all-paused'])

export type AutomationModeSchema = v.InferOutput<typeof AutomationModeSchema>

export const PendingModifiedValuesSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the compute and memory capacity class for the DB instance.'),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The allocated storage size for the DB instance specified in gibibytes (GiB).',
          ),
        ),
      ]),
      MasterUserPassword: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The master credentials for the DB instance.')),
      ]),
      Port: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The port for the DB instance.')),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The number of days for which automated backups are retained.'),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates that the Single-AZ DB instance will change to a Multi-AZ deployment.',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database engine version.')),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The license model for the DB instance.</p> <p>Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>',
          ),
        ),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The Provisioned IOPS value for the DB instance.')),
      ]),
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database identifier for the DB instance.')),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The storage type of the DB instance.')),
      ]),
      CACertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the CA certificate for the DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
      DBSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DB subnet group for the DB instance.')),
      ]),
      PendingCloudwatchLogsExports: PendingCloudwatchLogsExportsSchema,
      ProcessorFeatures: v.intersect([
        ProcessorFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.',
          ),
        ),
      ]),
      AutomationMode: v.intersect([
        AutomationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The automation mode of the RDS Custom DB instance: <code>full</code> or <code>all-paused</code>. If <code>full</code>, the DB instance automates monitoring and instance recovery. If <code>all-paused</code>, the instance pauses automation for the duration set by <code>--resume-full-automation-mode-minutes</code>.',
          ),
        ),
      ]),
      ResumeFullAutomationModeTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of minutes to pause the automation. When the time period ends, RDS Custom resumes full automation. The minimum value is 60 (default). The maximum value is 1,440.',
          ),
        ),
      ]),
      StorageThroughput: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The storage throughput of the DB instance.')),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database engine of the DB instance.')),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <code>ModifyDBInstance</code> operation and contains changes that will be applied during the next maintenance window.',
  ),
)

export type PendingModifiedValuesSchema = v.InferOutput<typeof PendingModifiedValuesSchema>

export const ReadReplicaDBInstanceIdentifierListSchema = v.array(
  v.intersect([StringSchema, v.any()]),
)

export type ReadReplicaDBInstanceIdentifierListSchema = v.InferOutput<
  typeof ReadReplicaDBInstanceIdentifierListSchema
>

export const ReadReplicaDBClusterIdentifierListSchema = v.array(
  v.intersect([StringSchema, v.any()]),
)

export type ReadReplicaDBClusterIdentifierListSchema = v.InferOutput<
  typeof ReadReplicaDBClusterIdentifierListSchema
>

export const ReplicaModeSchema = v.picklist(['open-read-only', 'mounted'])

export type ReplicaModeSchema = v.InferOutput<typeof ReplicaModeSchema>

export const OptionGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      OptionGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the option group that the instance belongs to.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the DB instance's option group membership. Valid values are: <code>in-sync</code>, <code>pending-apply</code>, <code>pending-removal</code>, <code>pending-maintenance-apply</code>, <code>pending-maintenance-removal</code>, <code>applying</code>, <code>removing</code>, and <code>failed</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides information on the option groups the DB instance is a member of.'),
)

export type OptionGroupMembershipSchema = v.InferOutput<typeof OptionGroupMembershipSchema>

export const OptionGroupMembershipListSchema = v.array(
  v.intersect([OptionGroupMembershipSchema, v.any()]),
)

export type OptionGroupMembershipListSchema = v.InferOutput<typeof OptionGroupMembershipListSchema>

export const DBInstanceStatusInfoSchema = v.pipe(
  v.partial(
    v.object({
      StatusType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('This value is currently "read replication."')),
      ]),
      Normal: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean value that is true if the instance is operating normally, or false if the instance is in an error state.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Status of the DB instance. For a StatusType of read replica, the values can be replicating, replication stop point set, replication stop point reached, error, stopped, or terminated.',
          ),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Details of the error if there is an error for the instance. If the instance isn't in an error state, this value is blank.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides a list of status information for a DB instance.'),
)

export type DBInstanceStatusInfoSchema = v.InferOutput<typeof DBInstanceStatusInfoSchema>

export const DBInstanceStatusInfoListSchema = v.array(
  v.intersect([DBInstanceStatusInfoSchema, v.any()]),
)

export type DBInstanceStatusInfoListSchema = v.InferOutput<typeof DBInstanceStatusInfoListSchema>

export const DBInstanceRoleSchema = v.pipe(
  v.partial(
    v.object({
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that is associated with the DB instance.',
          ),
        ),
      ]),
      FeatureName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the feature associated with the Amazon Web Services Identity and Access Management (IAM) role. For information about supported feature names, see <code>DBEngineVersion</code>.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the state of association between the IAM role and the DB instance. The Status property returns one of the following values:</p> <ul> <li> <p> <code>ACTIVE</code> - the IAM role ARN is associated with the DB instance and can be used to access other Amazon Web Services services on your behalf.</p> </li> <li> <p> <code>PENDING</code> - the IAM role ARN is being associated with the DB instance.</p> </li> <li> <p> <code>INVALID</code> - the IAM role ARN is associated with the DB instance, but the DB instance is unable to assume the IAM role in order to access other Amazon Web Services services on your behalf.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an Amazon Web Services Identity and Access Management (IAM) role that is associated with a DB instance.',
  ),
)

export type DBInstanceRoleSchema = v.InferOutput<typeof DBInstanceRoleSchema>

export const DBInstanceRolesSchema = v.array(v.intersect([DBInstanceRoleSchema, v.any()]))

export type DBInstanceRolesSchema = v.InferOutput<typeof DBInstanceRolesSchema>

export const DBInstanceAutomatedBackupsReplicationSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceAutomatedBackupsArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the replicated automated backups.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Automated backups of a DB instance replicated to another Amazon Web Services Region. They consist of system backups, transaction logs, and database instance properties.',
  ),
)

export type DBInstanceAutomatedBackupsReplicationSchema = v.InferOutput<
  typeof DBInstanceAutomatedBackupsReplicationSchema
>

export const DBInstanceAutomatedBackupsReplicationListSchema = v.array(
  v.intersect([DBInstanceAutomatedBackupsReplicationSchema, v.any()]),
)

export type DBInstanceAutomatedBackupsReplicationListSchema = v.InferOutput<
  typeof DBInstanceAutomatedBackupsReplicationListSchema
>

export const ActivityStreamPolicyStatusSchema = v.picklist([
  'locked',
  'unlocked',
  'locking-policy',
  'unlocking-policy',
])

export type ActivityStreamPolicyStatusSchema = v.InferOutput<
  typeof ActivityStreamPolicyStatusSchema
>

export const CertificateDetailsSchema = v.pipe(
  v.partial(
    v.object({
      CAIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The CA identifier of the CA certificate used for the DB instance's server certificate.",
          ),
        ),
      ]),
      ValidTill: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The expiration date of the DB instance’s server certificate.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Returns the details of the DB instance’s server certificate.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type CertificateDetailsSchema = v.InferOutput<typeof CertificateDetailsSchema>

export const DBInstanceSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-supplied database identifier. This identifier is the unique key that identifies a DB instance.',
          ),
        ),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the compute and memory capacity class of the DB instance.'),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database engine used for this DB instance.')),
      ]),
      DBInstanceStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current state of this database.</p> <p>For information about DB instance statuses, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/accessing-monitoring.html#Overview.DBInstance.Status">Viewing DB instance status</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
      AutomaticRestartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The time when a stopped DB instance is restarted automatically.'),
        ),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The master username for the DB instance.')),
      ]),
      DBName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains the initial database name that you provided (if required) when you created the DB instance. This name is returned for the life of your DB instance. For an RDS for Oracle CDB instance, the name identifies the PDB rather than the CDB.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The connection endpoint for the DB instance.</p> <note> <p>The endpoint might not be shown for instances with the status of <code>creating</code>.</p> </note>',
          ),
        ),
      ]),
      AllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The amount of storage in gibibytes (GiB) allocated for the DB instance.'),
        ),
      ]),
      InstanceCreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date and time when the DB instance was created.')),
      ]),
      PreferredBackupWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code>.',
          ),
        ),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of days for which automatic DB snapshots are retained.'),
        ),
      ]),
      DBSecurityGroups: v.intersect([
        DBSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of DB security group elements containing <code>DBSecurityGroup.Name</code> and <code>DBSecurityGroup.Status</code> subelements.',
          ),
        ),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of Amazon EC2 VPC security groups that the DB instance belongs to.',
          ),
        ),
      ]),
      DBParameterGroups: v.intersect([
        DBParameterGroupStatusListSchema,
        v.pipe(
          v.any(),
          v.description('The list of DB parameter groups applied to this DB instance.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Availability Zone where the DB instance is located.'),
        ),
      ]),
      DBSubnetGroup: v.intersect([
        DBSubnetGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the subnet group associated with the DB instance, including the name, description, and subnets in the subnet group.',
          ),
        ),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      PendingModifiedValues: v.intersect([
        PendingModifiedValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about pending changes to the DB instance. This information is returned only when there are pending changes. Specific changes are identified by subelements.',
          ),
        ),
      ]),
      LatestRestorableTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The latest time to which a database in this DB instance can be restored with point-in-time restore.',
          ),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates whether the DB instance is a Multi-AZ deployment. This setting doesn't apply to RDS Custom DB instances.",
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the database engine.')),
      ]),
      AutoMinorVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether minor version patches are applied automatically.'),
        ),
      ]),
      ReadReplicaSourceDBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the source DB instance if this DB instance is a read replica.',
          ),
        ),
      ]),
      ReadReplicaDBInstanceIdentifiers: v.intersect([
        ReadReplicaDBInstanceIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description('The identifiers of the read replicas associated with this DB instance.'),
        ),
      ]),
      ReadReplicaDBClusterIdentifiers: v.intersect([
        ReadReplicaDBClusterIdentifierListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifiers of Aurora DB clusters to which the RDS DB instance is replicated as a read replica. For example, when you create an Aurora read replica of an RDS for MySQL DB instance, the Aurora MySQL DB cluster for the Aurora read replica is shown. This output doesn't contain information about cross-Region Aurora read replicas.</p> <note> <p>Currently, each RDS DB instance can have only one Aurora read replica.</p> </note>",
          ),
        ),
      ]),
      ReplicaMode: v.intersect([
        ReplicaModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The open mode of an Oracle read replica. The default is <code>open-read-only</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.html">Working with Oracle Read Replicas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> <note> <p>This attribute is only supported in RDS for Oracle.</p> </note>',
          ),
        ),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The license model information for this DB instance. This setting doesn't apply to RDS Custom DB instances.",
          ),
        ),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Provisioned IOPS (I/O operations per second) value for the DB instance.',
          ),
        ),
      ]),
      OptionGroupMemberships: v.intersect([
        OptionGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description('The list of option group memberships for this DB instance.'),
        ),
      ]),
      CharacterSetName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, specifies the name of the character set that this instance is associated with.',
          ),
        ),
      ]),
      NcharCharacterSetName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the NCHAR character set for the Oracle DB instance. This character set specifies the Unicode encoding for data stored in table columns of type NCHAR, NCLOB, or NVARCHAR2.',
          ),
        ),
      ]),
      SecondaryAvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, specifies the name of the secondary Availability Zone for a DB instance with multi-AZ support.',
          ),
        ),
      ]),
      PubliclyAccessible: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the DB instance is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
          ),
        ),
      ]),
      StatusInfos: v.intersect([
        DBInstanceStatusInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of a read replica. If the DB instance isn't a read replica, the value is blank.",
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The storage type associated with the DB instance.')),
      ]),
      TdeCredentialArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN from the key store with which the instance is associated for TDE encryption.',
          ),
        ),
      ]),
      DbInstancePort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port that the DB instance listens on. If the DB instance is part of a DB cluster, this can be a different port than the DB cluster port.',
          ),
        ),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the DB instance is a member of a DB cluster, indicates the name of the DB cluster that the DB instance is a member of.',
          ),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether the DB instance is encrypted.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>StorageEncrypted</code> is enabled, the Amazon Web Services KMS key identifier for the encrypted DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          ),
        ),
      ]),
      DbiResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region-unique, immutable identifier for the DB instance. This identifier is found in Amazon Web Services CloudTrail log entries whenever the Amazon Web Services KMS key for the DB instance is accessed.',
          ),
        ),
      ]),
      CACertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the CA certificate for this DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
      DomainMemberships: v.intersect([
        DomainMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Active Directory Domain membership records associated with the DB instance.',
          ),
        ),
      ]),
      CopyTagsToSnapshot: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether tags are copied from the DB instance to snapshots of the DB instance.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Copying tags to snapshots is managed by the DB cluster. Setting this value for an Aurora DB instance has no effect on the DB cluster setting. For more information, see <code>DBCluster</code>.</p>",
          ),
        ),
      ]),
      MonitoringInterval: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance.',
          ),
        ),
      ]),
      EnhancedMonitoringResourceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log stream that receives the Enhanced Monitoring metrics data for the DB instance.',
          ),
        ),
      ]),
      MonitoringRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.',
          ),
        ),
      ]),
      PromotionTier: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The order of priority in which an Aurora Replica is promoted to the primary instance after a failure of the existing primary instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html#Aurora.Managing.FaultTolerance"> Fault Tolerance for an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.',
          ),
        ),
      ]),
      DBInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB instance.')),
      ]),
      Timezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone of the DB instance. In most cases, the <code>Timezone</code> element is empty. <code>Timezone</code> content appears only for Microsoft SQL Server DB instances that were created with a time zone specified.',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled for the DB instance.</p> <p>For a list of engine versions that support IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RDS_Fea_Regions_DB-eng.Feature.IamDatabaseAuthentication.html">IAM database authentication</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.Aurora_Fea_Regions_DB-eng.Feature.IAMdbauth.html">IAM database authentication in Aurora</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
      PerformanceInsightsEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether Performance Insights is enabled for the DB instance.'),
        ),
      ]),
      PerformanceInsightsKMSKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          ),
        ),
      ]),
      PerformanceInsightsRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days to retain Performance Insights data.</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p>',
          ),
        ),
      ]),
      EnabledCloudwatchLogsExports: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of log types that this DB instance is configured to export to CloudWatch Logs.</p> <p>Log types vary by DB engine. For information about the log types for each DB engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html">Monitoring Amazon RDS log files</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
      ProcessorFeatures: v.intersect([
        ProcessorFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.',
          ),
        ),
      ]),
      DeletionProtection: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          ),
        ),
      ]),
      AssociatedRoles: v.intersect([
        DBInstanceRolesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Identity and Access Management (IAM) roles associated with the DB instance.',
          ),
        ),
      ]),
      ListenerEndpoint: v.intersect([
        EndpointSchema,
        v.pipe(
          v.any(),
          v.description('The listener connection endpoint for SQL Server Always On.'),
        ),
      ]),
      MaxAllocatedStorage: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.',
          ),
        ),
      ]),
      TagList: TagListSchema,
      DBInstanceAutomatedBackupsReplications: v.intersect([
        DBInstanceAutomatedBackupsReplicationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of replicated automated backups associated with the DB instance.',
          ),
        ),
      ]),
      CustomerOwnedIpEnabled: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether a customer-owned IP address (CoIP) is enabled for an RDS on Outposts DB instance.</p> <p>A <i>CoIP </i>provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          ),
        ),
      ]),
      AwsBackupRecoveryPointArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the recovery point in Amazon Web Services Backup.',
          ),
        ),
      ]),
      ActivityStreamStatus: v.intersect([
        ActivityStreamStatusSchema,
        v.pipe(v.any(), v.description('The status of the database activity stream.')),
      ]),
      ActivityStreamKmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services KMS key identifier used for encrypting messages in the database activity stream. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.',
          ),
        ),
      ]),
      ActivityStreamKinesisStreamName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Kinesis data stream used for the database activity stream.',
          ),
        ),
      ]),
      ActivityStreamMode: v.intersect([
        ActivityStreamModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The mode of the database activity stream. Database events such as a change or access generate an activity stream event. RDS for Oracle always handles these events asynchronously.',
          ),
        ),
      ]),
      ActivityStreamEngineNativeAuditFieldsIncluded: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether engine-native audit fields are included in the database activity stream.',
          ),
        ),
      ]),
      AutomationMode: v.intersect([
        AutomationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The automation mode of the RDS Custom DB instance: <code>full</code> or <code>all paused</code>. If <code>full</code>, the DB instance automates monitoring and instance recovery. If <code>all paused</code>, the instance pauses automation for the duration set by <code>--resume-full-automation-mode-minutes</code>.',
          ),
        ),
      ]),
      ResumeFullAutomationModeTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of minutes to pause the automation. When the time period ends, RDS Custom resumes full automation. The minimum value is 60 (default). The maximum value is 1,440.',
          ),
        ),
      ]),
      CustomIamInstanceProfile: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance. The instance profile must meet the following requirements:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p>',
          ),
        ),
      ]),
      BackupTarget: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location where automated backups and manual snapshots are stored: Amazon Web Services Outposts or the Amazon Web Services Region.',
          ),
        ),
      ]),
      NetworkType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB instance.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          ),
        ),
      ]),
      ActivityStreamPolicyStatus: v.intersect([
        ActivityStreamPolicyStatusSchema,
        v.pipe(v.any(), v.description('The status of the policy state of the activity stream.')),
      ]),
      StorageThroughput: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The storage throughput for the DB instance.</p> <p>This setting applies only to the <code>gp3</code> storage type.</p>',
          ),
        ),
      ]),
      DBSystemId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Oracle system ID (Oracle SID) for a container database (CDB). The Oracle SID is also the name of the CDB. This setting is only valid for RDS Custom DB instances.',
          ),
        ),
      ]),
      MasterUserSecret: v.intersect([
        MasterUserSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The secret managed by RDS in Amazon Web Services Secrets Manager for the master user password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
      CertificateDetails: v.intersect([
        CertificateDetailsSchema,
        v.pipe(v.any(), v.description("The details of the DB instance's server certificate.")),
      ]),
      ReadReplicaSourceDBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the source DB cluster if this DB instance is a read replica.',
          ),
        ),
      ]),
      PercentProgress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The progress of the storage optimization operation as a percentage.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details of an Amazon RDS DB instance.</p> <p>This data type is used as a response element in the operations <code>CreateDBInstance</code>, <code>CreateDBInstanceReadReplica</code>, <code>DeleteDBInstance</code>, <code>DescribeDBInstances</code>, <code>ModifyDBInstance</code>, <code>PromoteReadReplica</code>, <code>RebootDBInstance</code>, <code>RestoreDBInstanceFromDBSnapshot</code>, <code>RestoreDBInstanceFromS3</code>, <code>RestoreDBInstanceToPointInTime</code>, <code>StartDBInstance</code>, and <code>StopDBInstance</code>.</p>',
  ),
)

export type DBInstanceSchema = v.InferOutput<typeof DBInstanceSchema>

export const CreateDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type CreateDBInstanceResultSchema = v.InferOutput<typeof CreateDBInstanceResultSchema>

export const DBInstanceAlreadyExistsFaultSchema = v.any()

export type DBInstanceAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBInstanceAlreadyExistsFaultSchema
>

export const InsufficientDBInstanceCapacityFaultSchema = v.any()

export type InsufficientDBInstanceCapacityFaultSchema = v.InferOutput<
  typeof InsufficientDBInstanceCapacityFaultSchema
>

export const ProvisionedIopsNotAvailableInAZFaultSchema = v.any()

export type ProvisionedIopsNotAvailableInAZFaultSchema = v.InferOutput<
  typeof ProvisionedIopsNotAvailableInAZFaultSchema
>

export const StorageTypeNotSupportedFaultSchema = v.any()

export type StorageTypeNotSupportedFaultSchema = v.InferOutput<
  typeof StorageTypeNotSupportedFaultSchema
>

export const AuthorizationNotFoundFaultSchema = v.any()

export type AuthorizationNotFoundFaultSchema = v.InferOutput<
  typeof AuthorizationNotFoundFaultSchema
>

export const BackupPolicyNotFoundFaultSchema = v.any()

export type BackupPolicyNotFoundFaultSchema = v.InferOutput<typeof BackupPolicyNotFoundFaultSchema>

export const NetworkTypeNotSupportedSchema = v.any()

export type NetworkTypeNotSupportedSchema = v.InferOutput<typeof NetworkTypeNotSupportedSchema>

export const CertificateNotFoundFaultSchema = v.any()

export type CertificateNotFoundFaultSchema = v.InferOutput<typeof CertificateNotFoundFaultSchema>

export const CreateDBInstanceReadReplicaResultSchema = v.partial(
  v.object({ DBInstance: DBInstanceSchema }),
)

export type CreateDBInstanceReadReplicaResultSchema = v.InferOutput<
  typeof CreateDBInstanceReadReplicaResultSchema
>

export const DBSubnetGroupNotAllowedFaultSchema = v.any()

export type DBSubnetGroupNotAllowedFaultSchema = v.InferOutput<
  typeof DBSubnetGroupNotAllowedFaultSchema
>

export const InvalidDBSubnetGroupFaultSchema = v.any()

export type InvalidDBSubnetGroupFaultSchema = v.InferOutput<typeof InvalidDBSubnetGroupFaultSchema>

export const CreateDBParameterGroupResultSchema = v.partial(
  v.object({ DBParameterGroup: DBParameterGroupSchema }),
)

export type CreateDBParameterGroupResultSchema = v.InferOutput<
  typeof CreateDBParameterGroupResultSchema
>

export const DBProxyStatusSchema = v.picklist([
  'available',
  'modifying',
  'incompatible-network',
  'insufficient-resource-limits',
  'creating',
  'deleting',
  'suspended',
  'suspending',
  'reactivating',
])

export type DBProxyStatusSchema = v.InferOutput<typeof DBProxyStatusSchema>

export const AuthSchemeSchema = v.literal('SECRETS')

export type AuthSchemeSchema = v.InferOutput<typeof AuthSchemeSchema>

export const IAMAuthModeSchema = v.picklist(['DISABLED', 'REQUIRED', 'ENABLED'])

export type IAMAuthModeSchema = v.InferOutput<typeof IAMAuthModeSchema>

export const ClientPasswordAuthTypeSchema = v.picklist([
  'MYSQL_NATIVE_PASSWORD',
  'POSTGRES_SCRAM_SHA_256',
  'POSTGRES_MD5',
  'SQL_SERVER_AUTHENTICATION',
])

export type ClientPasswordAuthTypeSchema = v.InferOutput<typeof ClientPasswordAuthTypeSchema>

export const UserAuthConfigInfoSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-specified description about the authentication used by a proxy to log in as a specific database user.',
          ),
        ),
      ]),
      UserName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database user to which the proxy connects.'),
        ),
      ]),
      AuthScheme: v.intersect([
        AuthSchemeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of authentication that the proxy uses for connections from the proxy to the underlying database.',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) representing the secret that the proxy uses to authenticate to the RDS DB instance or Aurora DB cluster. These secrets are stored within Amazon Secrets Manager.',
          ),
        ),
      ]),
      IAMAuth: v.intersect([
        IAMAuthModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to require or disallow Amazon Web Services Identity and Access Management (IAM) authentication for connections to the proxy. The <code>ENABLED</code> value is valid only for proxies with RDS for Microsoft SQL Server.',
          ),
        ),
      ]),
      ClientPasswordAuthType: v.intersect([
        ClientPasswordAuthTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of authentication the proxy uses for connections from clients.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns the details of authentication used by a proxy to log in as a specific database user.',
  ),
)

export type UserAuthConfigInfoSchema = v.InferOutput<typeof UserAuthConfigInfoSchema>

export const UserAuthConfigInfoListSchema = v.array(UserAuthConfigInfoSchema)

export type UserAuthConfigInfoListSchema = v.InferOutput<typeof UserAuthConfigInfoListSchema>

export const DBProxySchema = v.pipe(
  v.partial(
    v.object({
      DBProxyName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the proxy. This name must be unique for all proxies owned by your Amazon Web Services account in the specified Amazon Web Services Region.',
          ),
        ),
      ]),
      DBProxyArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the proxy.')),
      ]),
      Status: v.intersect([
        DBProxyStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of this proxy. A status of <code>available</code> means the proxy is ready to handle requests. Other values indicate that you must wait for the proxy to be ready, or take some action to resolve an issue.',
          ),
        ),
      ]),
      EngineFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The kinds of databases that the proxy can connect to. This value determines which database network protocol the proxy recognizes when it interprets network traffic to and from the database. <code>MYSQL</code> supports Aurora MySQL, RDS for MariaDB, and RDS for MySQL databases. <code>POSTGRESQL</code> supports Aurora PostgreSQL and RDS for PostgreSQL databases. <code>SQLSERVER</code> supports RDS for Microsoft SQL Server databases.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the VPC ID of the DB proxy.')),
      ]),
      VpcSecurityGroupIds: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('Provides a list of VPC security groups that the proxy belongs to.'),
        ),
      ]),
      VpcSubnetIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The EC2 subnet IDs for the proxy.')),
      ]),
      Auth: v.intersect([
        UserAuthConfigInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more data structures specifying the authorization mechanism to connect to the associated RDS DB instance or Aurora DB cluster.',
          ),
        ),
      ]),
      RoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the IAM role that the proxy uses to access Amazon Secrets Manager.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint that you can use to connect to the DB proxy. You include the endpoint value in the connection string for a database client application.',
          ),
        ),
      ]),
      RequireTLS: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether Transport Layer Security (TLS) encryption is required for connections to the proxy.',
          ),
        ),
      ]),
      IdleClientTimeout: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of seconds a connection to the proxy can have no activity before the proxy drops the client connection. The proxy keeps the underlying database connection open and puts it back into the connection pool for reuse by later connection requests.</p> <p>Default: 1800 (30 minutes)</p> <p>Constraints: 1 to 28,800</p>',
          ),
        ),
      ]),
      DebugLogging: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the proxy includes detailed information about SQL statements in its logs. This information helps you to debug issues involving SQL behavior or the performance and scalability of the proxy connections. The debug information includes the text of SQL statements that you submit through the proxy. Thus, only enable this setting when needed for debugging, and only when you have security measures in place to safeguard any sensitive information that appears in the logs.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date and time when the proxy was first created.')),
      ]),
      UpdatedDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date and time when the proxy was last updated.')),
      ]),
    }),
  ),
  v.description(
    '<p>The data structure representing a proxy managed by the RDS Proxy.</p> <p>This data type is used as a response element in the <code>DescribeDBProxies</code> action.</p>',
  ),
)

export type DBProxySchema = v.InferOutput<typeof DBProxySchema>

export const CreateDBProxyResponseSchema = v.partial(
  v.object({
    DBProxy: v.intersect([
      DBProxySchema,
      v.pipe(
        v.any(),
        v.description('The <code>DBProxy</code> structure corresponding to the new proxy.'),
      ),
    ]),
  }),
)

export type CreateDBProxyResponseSchema = v.InferOutput<typeof CreateDBProxyResponseSchema>

export const UserAuthConfigSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A user-specified description about the authentication used by a proxy to log in as a specific database user.',
          ),
        ),
      ]),
      UserName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database user to which the proxy connects.'),
        ),
      ]),
      AuthScheme: v.intersect([
        AuthSchemeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of authentication that the proxy uses for connections from the proxy to the underlying database.',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) representing the secret that the proxy uses to authenticate to the RDS DB instance or Aurora DB cluster. These secrets are stored within Amazon Secrets Manager.',
          ),
        ),
      ]),
      IAMAuth: v.intersect([
        IAMAuthModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether to require or disallow Amazon Web Services Identity and Access Management (IAM) authentication for connections to the proxy. The <code>ENABLED</code> value is valid only for proxies with RDS for Microsoft SQL Server.',
          ),
        ),
      ]),
      ClientPasswordAuthType: v.intersect([
        ClientPasswordAuthTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of authentication the proxy uses for connections from clients.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the details of authentication used by a proxy to log in as a specific database user.',
  ),
)

export type UserAuthConfigSchema = v.InferOutput<typeof UserAuthConfigSchema>

export const DBProxyAlreadyExistsFaultSchema = v.any()

export type DBProxyAlreadyExistsFaultSchema = v.InferOutput<typeof DBProxyAlreadyExistsFaultSchema>

export const DBProxyQuotaExceededFaultSchema = v.any()

export type DBProxyQuotaExceededFaultSchema = v.InferOutput<typeof DBProxyQuotaExceededFaultSchema>

export const DBProxyEndpointStatusSchema = v.picklist([
  'available',
  'modifying',
  'incompatible-network',
  'insufficient-resource-limits',
  'creating',
  'deleting',
])

export type DBProxyEndpointStatusSchema = v.InferOutput<typeof DBProxyEndpointStatusSchema>

export const DBProxyEndpointTargetRoleSchema = v.picklist(['READ_WRITE', 'READ_ONLY'])

export type DBProxyEndpointTargetRoleSchema = v.InferOutput<typeof DBProxyEndpointTargetRoleSchema>

export const DBProxyEndpointSchema = v.pipe(
  v.partial(
    v.object({
      DBProxyEndpointName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name for the DB proxy endpoint. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
          ),
        ),
      ]),
      DBProxyEndpointArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the DB proxy endpoint.')),
      ]),
      DBProxyName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the DB proxy that is associated with this DB proxy endpoint.',
          ),
        ),
      ]),
      Status: v.intersect([
        DBProxyEndpointStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of this DB proxy endpoint. A status of <code>available</code> means the endpoint is ready to handle requests. Other values indicate that you must wait for the endpoint to be ready, or take some action to resolve an issue.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the VPC ID of the DB proxy endpoint.')),
      ]),
      VpcSecurityGroupIds: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides a list of VPC security groups that the DB proxy endpoint belongs to.',
          ),
        ),
      ]),
      VpcSubnetIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The EC2 subnet IDs for the DB proxy endpoint.')),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint that you can use to connect to the DB proxy. You include the endpoint value in the connection string for a database client application.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the DB proxy endpoint was first created.'),
        ),
      ]),
      TargetRole: v.intersect([
        DBProxyEndpointTargetRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the DB proxy endpoint can be used for read/write or read-only operations.',
          ),
        ),
      ]),
      IsDefault: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether this endpoint is the default endpoint for the associated DB proxy. Default DB proxy endpoints always have read/write capability. Other endpoints that you associate with the DB proxy can be either read/write or read-only.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The data structure representing an endpoint associated with a DB proxy. RDS automatically creates one endpoint for each DB proxy. For Aurora DB clusters, you can associate additional endpoints with the same DB proxy. These endpoints can be read/write or read-only. They can also reside in different VPCs than the associated DB proxy.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyEndpoints</code> operation.</p>',
  ),
)

export type DBProxyEndpointSchema = v.InferOutput<typeof DBProxyEndpointSchema>

export const CreateDBProxyEndpointResponseSchema = v.partial(
  v.object({
    DBProxyEndpoint: v.intersect([
      DBProxyEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          "The <code>DBProxyEndpoint</code> object that is created by the API operation. The DB proxy endpoint that you create might provide capabilities such as read/write or read-only operations, or using a different VPC than the proxy's default VPC.",
        ),
      ),
    ]),
  }),
)

export type CreateDBProxyEndpointResponseSchema = v.InferOutput<
  typeof CreateDBProxyEndpointResponseSchema
>

export const DBProxyEndpointAlreadyExistsFaultSchema = v.any()

export type DBProxyEndpointAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBProxyEndpointAlreadyExistsFaultSchema
>

export const DBProxyEndpointQuotaExceededFaultSchema = v.any()

export type DBProxyEndpointQuotaExceededFaultSchema = v.InferOutput<
  typeof DBProxyEndpointQuotaExceededFaultSchema
>

export const InvalidDBProxyStateFaultSchema = v.any()

export type InvalidDBProxyStateFaultSchema = v.InferOutput<typeof InvalidDBProxyStateFaultSchema>

export const CreateDBSecurityGroupResultSchema = v.partial(
  v.object({ DBSecurityGroup: DBSecurityGroupSchema }),
)

export type CreateDBSecurityGroupResultSchema = v.InferOutput<
  typeof CreateDBSecurityGroupResultSchema
>

export const DBSecurityGroupAlreadyExistsFaultSchema = v.any()

export type DBSecurityGroupAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBSecurityGroupAlreadyExistsFaultSchema
>

export const DBSecurityGroupQuotaExceededFaultSchema = v.any()

export type DBSecurityGroupQuotaExceededFaultSchema = v.InferOutput<
  typeof DBSecurityGroupQuotaExceededFaultSchema
>

export const DBSecurityGroupNotSupportedFaultSchema = v.any()

export type DBSecurityGroupNotSupportedFaultSchema = v.InferOutput<
  typeof DBSecurityGroupNotSupportedFaultSchema
>

export const CreateDBSnapshotResultSchema = v.partial(v.object({ DBSnapshot: DBSnapshotSchema }))

export type CreateDBSnapshotResultSchema = v.InferOutput<typeof CreateDBSnapshotResultSchema>

export const CreateDBSubnetGroupResultSchema = v.partial(
  v.object({ DBSubnetGroup: DBSubnetGroupSchema }),
)

export type CreateDBSubnetGroupResultSchema = v.InferOutput<typeof CreateDBSubnetGroupResultSchema>

export const DBSubnetGroupAlreadyExistsFaultSchema = v.any()

export type DBSubnetGroupAlreadyExistsFaultSchema = v.InferOutput<
  typeof DBSubnetGroupAlreadyExistsFaultSchema
>

export const DBSubnetGroupQuotaExceededFaultSchema = v.any()

export type DBSubnetGroupQuotaExceededFaultSchema = v.InferOutput<
  typeof DBSubnetGroupQuotaExceededFaultSchema
>

export const DBSubnetQuotaExceededFaultSchema = v.any()

export type DBSubnetQuotaExceededFaultSchema = v.InferOutput<
  typeof DBSubnetQuotaExceededFaultSchema
>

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

export const SubscriptionCategoryNotFoundFaultSchema = v.any()

export type SubscriptionCategoryNotFoundFaultSchema = v.InferOutput<
  typeof SubscriptionCategoryNotFoundFaultSchema
>

export const ReadersArnListSchema = v.array(StringSchema)

export type ReadersArnListSchema = v.InferOutput<typeof ReadersArnListSchema>

export const GlobalClusterMemberSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for each Aurora cluster.')),
      ]),
      Readers: v.intersect([
        ReadersArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Aurora global database.',
          ),
        ),
      ]),
      IsWriter: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the Aurora cluster is the primary cluster (that is, has read-write capability) for the Aurora global database with which it is associated.',
          ),
        ),
      ]),
      GlobalWriteForwardingStatus: v.intersect([
        WriteForwardingStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether a secondary cluster in an Aurora global database has write forwarding enabled, not enabled, or is in the process of enabling it.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A data structure with information about any primary and secondary clusters associated with an Aurora global database.',
  ),
)

export type GlobalClusterMemberSchema = v.InferOutput<typeof GlobalClusterMemberSchema>

export const GlobalClusterMemberListSchema = v.array(
  v.intersect([GlobalClusterMemberSchema, v.any()]),
)

export type GlobalClusterMemberListSchema = v.InferOutput<typeof GlobalClusterMemberListSchema>

export const FailoverStatusSchema = v.picklist(['pending', 'failing-over', 'cancelling'])

export type FailoverStatusSchema = v.InferOutput<typeof FailoverStatusSchema>

export const FailoverStateSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        FailoverStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current status of the Aurora global database (<a>GlobalCluster</a>). Possible values are as follows:</p> <ul> <li> <p>pending &#x96; A request to fail over the Aurora global database (<a>GlobalCluster</a>) has been received by the service. The <code>GlobalCluster</code>'s primary DB cluster and the specified secondary DB cluster are being verified before the failover process can start.</p> </li> <li> <p>failing-over &#x96; This status covers the range of Aurora internal operations that take place during the failover process, such as demoting the primary Aurora DB cluster, promoting the secondary Aurora DB, and synchronizing replicas.</p> </li> <li> <p>cancelling &#x96; The request to fail over the Aurora global database (<a>GlobalCluster</a>) was cancelled and the primary Aurora DB cluster and the selected secondary Aurora DB cluster are returning to their previous states.</p> </li> </ul>",
          ),
        ),
      ]),
      FromDbClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Aurora DB cluster that is currently being demoted, and which is associated with this state.',
          ),
        ),
      ]),
      ToDbClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Aurora DB cluster that is currently being promoted, and which is associated with this state.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the state of scheduled or in-process failover operations on an Aurora global database (<a>GlobalCluster</a>). This Data type is empty unless a failover operation is scheduled or is currently underway on the Aurora global database.',
  ),
)

export type FailoverStateSchema = v.InferOutput<typeof FailoverStateSchema>

export const GlobalClusterSchema = v.pipe(
  v.partial(
    v.object({
      GlobalClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user-supplied global database cluster identifier. This identifier is the unique key that identifies a global database cluster.',
          ),
        ),
      ]),
      GlobalClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region-unique, immutable identifier for the global database cluster. This identifier is found in Amazon Web Services CloudTrail log entries whenever the Amazon Web Services KMS key for the DB cluster is accessed.',
          ),
        ),
      ]),
      GlobalClusterArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the global database cluster.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the current state of this global database cluster.'),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Aurora database engine used by the global database cluster.'),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the database engine version.')),
      ]),
      DatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The default database name within the new global database cluster.'),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The storage encryption setting for the global database cluster.'),
        ),
      ]),
      DeletionProtection: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The deletion protection setting for the new global database cluster.'),
        ),
      ]),
      GlobalClusterMembers: v.intersect([
        GlobalClusterMemberListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of primary and secondary clusters within the global database cluster.',
          ),
        ),
      ]),
      FailoverState: v.intersect([
        FailoverStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'A data object containing all properties for the current state of an in-process or pending failover process for this Aurora global database. This object is empty unless the <a>FailoverGlobalCluster</a> API operation has been called on this Aurora global database (<a>GlobalCluster</a>).',
          ),
        ),
      ]),
    }),
  ),
  v.description('A data type representing an Aurora global database.'),
)

export type GlobalClusterSchema = v.InferOutput<typeof GlobalClusterSchema>

export const CreateGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type CreateGlobalClusterResultSchema = v.InferOutput<typeof CreateGlobalClusterResultSchema>

export const GlobalClusterAlreadyExistsFaultSchema = v.any()

export type GlobalClusterAlreadyExistsFaultSchema = v.InferOutput<
  typeof GlobalClusterAlreadyExistsFaultSchema
>

export const GlobalClusterQuotaExceededFaultSchema = v.any()

export type GlobalClusterQuotaExceededFaultSchema = v.InferOutput<
  typeof GlobalClusterQuotaExceededFaultSchema
>

export const CreateOptionGroupResultSchema = v.partial(v.object({ OptionGroup: OptionGroupSchema }))

export type CreateOptionGroupResultSchema = v.InferOutput<typeof CreateOptionGroupResultSchema>

export const DeleteBlueGreenDeploymentResponseSchema = v.partial(
  v.object({ BlueGreenDeployment: BlueGreenDeploymentSchema }),
)

export type DeleteBlueGreenDeploymentResponseSchema = v.InferOutput<
  typeof DeleteBlueGreenDeploymentResponseSchema
>

export const InvalidBlueGreenDeploymentStateFaultSchema = v.any()

export type InvalidBlueGreenDeploymentStateFaultSchema = v.InferOutput<
  typeof InvalidBlueGreenDeploymentStateFaultSchema
>

export const CustomDBEngineVersionNotFoundFaultSchema = v.any()

export type CustomDBEngineVersionNotFoundFaultSchema = v.InferOutput<
  typeof CustomDBEngineVersionNotFoundFaultSchema
>

export const InvalidCustomDBEngineVersionStateFaultSchema = v.any()

export type InvalidCustomDBEngineVersionStateFaultSchema = v.InferOutput<
  typeof InvalidCustomDBEngineVersionStateFaultSchema
>

export const DeleteDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type DeleteDBClusterResultSchema = v.InferOutput<typeof DeleteDBClusterResultSchema>

export const DBClusterAutomatedBackupQuotaExceededFaultSchema = v.any()

export type DBClusterAutomatedBackupQuotaExceededFaultSchema = v.InferOutput<
  typeof DBClusterAutomatedBackupQuotaExceededFaultSchema
>

export const RestoreWindowSchema = v.pipe(
  v.partial(
    v.object({
      EarliestTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The earliest time you can restore an instance to.')),
      ]),
      LatestTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The latest time you can restore an instance to.')),
      ]),
    }),
  ),
  v.description('Earliest and latest time an instance can be restored to:'),
)

export type RestoreWindowSchema = v.InferOutput<typeof RestoreWindowSchema>

export const DBClusterAutomatedBackupSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database engine for this automated backup.'),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The VPC ID associated with the DB cluster.')),
      ]),
      DBClusterAutomatedBackupsArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the automated backups.')),
      ]),
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier for the source DB cluster, which can't be changed and which is unique to an Amazon Web Services Region.",
          ),
        ),
      ]),
      RestoreWindow: RestoreWindowSchema,
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The master user name of the automated backup.')),
      ]),
      DbClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource ID for the source DB cluster, which can't be changed and which is unique to an Amazon Web Services Region.",
          ),
        ),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region associated with the automated backup.'),
        ),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The license model information for this DB cluster automated backup.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of status information for an automated backup:</p> <ul> <li> <p> <code>retained</code> - Automated backups for deleted clusters.</p> </li> </ul>',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          ),
        ),
      ]),
      ClusterCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the DB cluster was created, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      StorageEncrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the source DB cluster is encrypted.')),
      ]),
      AllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "For all database engines except Amazon Aurora, <code>AllocatedStorage</code> specifies the allocated storage size in gibibytes (GiB). For Aurora, <code>AllocatedStorage</code> always returns 1, because Aurora DB cluster storage size isn't fixed, but instead automatically adjusts as needed.",
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the database engine for the automated backup.'),
        ),
      ]),
      DBClusterArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the source DB cluster.')),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The retention period for the automated backups.')),
      ]),
      EngineMode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The engine mode of the database engine for the automated backup.'),
        ),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zones where instances in the DB cluster can be created. For information on Amazon Web Services Regions and Availability Zones, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.RegionsAndAvailabilityZones.html">Regions and Availability Zones</a>.',
          ),
        ),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port number that the automated backup used for connections.</p> <p>Default: Inherits from the source DB cluster</p> <p>Valid Values: <code>1150-65535</code> </p>',
          ),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services KMS key ID for an automated backup.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          ),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The storage type associated with the DB cluster.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IOPS (I/O operations per second) value for the automated backup.</p> <p>This setting is only for non-Aurora Multi-AZ DB clusters.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An automated backup of a DB cluster. It consists of system backups, transaction logs, and the database cluster properties that existed at the time you deleted the source cluster.',
  ),
)

export type DBClusterAutomatedBackupSchema = v.InferOutput<typeof DBClusterAutomatedBackupSchema>

export const DeleteDBClusterAutomatedBackupResultSchema = v.partial(
  v.object({ DBClusterAutomatedBackup: DBClusterAutomatedBackupSchema }),
)

export type DeleteDBClusterAutomatedBackupResultSchema = v.InferOutput<
  typeof DeleteDBClusterAutomatedBackupResultSchema
>

export const InvalidDBClusterAutomatedBackupStateFaultSchema = v.any()

export type InvalidDBClusterAutomatedBackupStateFaultSchema = v.InferOutput<
  typeof InvalidDBClusterAutomatedBackupStateFaultSchema
>

export const DBClusterAutomatedBackupNotFoundFaultSchema = v.any()

export type DBClusterAutomatedBackupNotFoundFaultSchema = v.InferOutput<
  typeof DBClusterAutomatedBackupNotFoundFaultSchema
>

export const InvalidDBClusterEndpointStateFaultSchema = v.any()

export type InvalidDBClusterEndpointStateFaultSchema = v.InferOutput<
  typeof InvalidDBClusterEndpointStateFaultSchema
>

export const DBClusterEndpointNotFoundFaultSchema = v.any()

export type DBClusterEndpointNotFoundFaultSchema = v.InferOutput<
  typeof DBClusterEndpointNotFoundFaultSchema
>

export const InvalidDBParameterGroupStateFaultSchema = v.any()

export type InvalidDBParameterGroupStateFaultSchema = v.InferOutput<
  typeof InvalidDBParameterGroupStateFaultSchema
>

export const DeleteDBClusterSnapshotResultSchema = v.partial(
  v.object({ DBClusterSnapshot: DBClusterSnapshotSchema }),
)

export type DeleteDBClusterSnapshotResultSchema = v.InferOutput<
  typeof DeleteDBClusterSnapshotResultSchema
>

export const DeleteDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type DeleteDBInstanceResultSchema = v.InferOutput<typeof DeleteDBInstanceResultSchema>

export const DBInstanceAutomatedBackupQuotaExceededFaultSchema = v.any()

export type DBInstanceAutomatedBackupQuotaExceededFaultSchema = v.InferOutput<
  typeof DBInstanceAutomatedBackupQuotaExceededFaultSchema
>

export const DBInstanceAutomatedBackupSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the automated backups.')),
      ]),
      DbiResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource ID for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.",
          ),
        ),
      ]),
      Region: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region associated with the automated backup.'),
        ),
      ]),
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.",
          ),
        ),
      ]),
      RestoreWindow: v.intersect([
        RestoreWindowSchema,
        v.pipe(v.any(), v.description('Earliest and latest time an instance can be restored to.')),
      ]),
      AllocatedStorage: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Specifies the allocated storage size in gibibytes (GiB).')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides a list of status information for an automated backup:</p> <ul> <li> <p> <code>active</code> - Automated backups for current instances.</p> </li> <li> <p> <code>retained</code> - Automated backups for deleted instances.</p> </li> <li> <p> <code>creating</code> - Automated backups that are waiting for the first automated snapshot to be available.</p> </li> </ul>',
          ),
        ),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port number that the automated backup used for connections.</p> <p>Default: Inherits from the source DB instance</p> <p>Valid Values: <code>1150-65535</code> </p>',
          ),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Availability Zone that the automated backup was created in. For information on Amazon Web Services Regions and Availability Zones, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RegionsAndAvailabilityZones.html">Regions and Availability Zones</a>.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the VPC ID associated with the DB instance.')),
      ]),
      InstanceCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('Provides the date and time that the DB instance was created.'),
        ),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The master user name of an automated backup.')),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database engine for this automated backup.'),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the database engine for the automated backup.'),
        ),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('License model information for the automated backup.')),
      ]),
      Iops: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The IOPS (I/O operations per second) value for the automated backup.'),
        ),
      ]),
      OptionGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option group the automated backup is associated with. If omitted, the default option group for the engine specified is used.',
          ),
        ),
      ]),
      TdeCredentialArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN from the key store with which the automated backup is associated for TDE encryption.',
          ),
        ),
      ]),
      Encrypted: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the automated backup is encrypted.')),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the storage type associated with the automated backup.'),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services KMS key ID for an automated backup.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
          ),
        ),
      ]),
      Timezone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone of the automated backup. In most cases, the <code>Timezone</code> element is empty. <code>Timezone</code> content appears only for Microsoft SQL Server DB instances that were created with a time zone specified.',
          ),
        ),
      ]),
      IAMDatabaseAuthenticationEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled, and otherwise false.',
          ),
        ),
      ]),
      BackupRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The retention period for the automated backups.')),
      ]),
      DBInstanceAutomatedBackupsArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the replicated automated backups.'),
        ),
      ]),
      DBInstanceAutomatedBackupsReplications: v.intersect([
        DBInstanceAutomatedBackupsReplicationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of replications to different Amazon Web Services Regions associated with the automated backup.',
          ),
        ),
      ]),
      BackupTarget: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies where automated backups are stored: Amazon Web Services Outposts or the Amazon Web Services Region.',
          ),
        ),
      ]),
      StorageThroughput: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the storage throughput for the automated backup.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An automated backup of a DB instance. It consists of system backups, transaction logs, and the database instance properties that existed at the time you deleted the source instance.',
  ),
)

export type DBInstanceAutomatedBackupSchema = v.InferOutput<typeof DBInstanceAutomatedBackupSchema>

export const DeleteDBInstanceAutomatedBackupResultSchema = v.partial(
  v.object({ DBInstanceAutomatedBackup: DBInstanceAutomatedBackupSchema }),
)

export type DeleteDBInstanceAutomatedBackupResultSchema = v.InferOutput<
  typeof DeleteDBInstanceAutomatedBackupResultSchema
>

export const InvalidDBInstanceAutomatedBackupStateFaultSchema = v.any()

export type InvalidDBInstanceAutomatedBackupStateFaultSchema = v.InferOutput<
  typeof InvalidDBInstanceAutomatedBackupStateFaultSchema
>

export const DBInstanceAutomatedBackupNotFoundFaultSchema = v.any()

export type DBInstanceAutomatedBackupNotFoundFaultSchema = v.InferOutput<
  typeof DBInstanceAutomatedBackupNotFoundFaultSchema
>

export const DeleteDBProxyResponseSchema = v.partial(
  v.object({
    DBProxy: v.intersect([
      DBProxySchema,
      v.pipe(
        v.any(),
        v.description(
          'The data structure representing the details of the DB proxy that you delete.',
        ),
      ),
    ]),
  }),
)

export type DeleteDBProxyResponseSchema = v.InferOutput<typeof DeleteDBProxyResponseSchema>

export const DeleteDBProxyEndpointResponseSchema = v.partial(
  v.object({
    DBProxyEndpoint: v.intersect([
      DBProxyEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data structure representing the details of the DB proxy endpoint that you delete.',
        ),
      ),
    ]),
  }),
)

export type DeleteDBProxyEndpointResponseSchema = v.InferOutput<
  typeof DeleteDBProxyEndpointResponseSchema
>

export const DBProxyEndpointNotFoundFaultSchema = v.any()

export type DBProxyEndpointNotFoundFaultSchema = v.InferOutput<
  typeof DBProxyEndpointNotFoundFaultSchema
>

export const InvalidDBProxyEndpointStateFaultSchema = v.any()

export type InvalidDBProxyEndpointStateFaultSchema = v.InferOutput<
  typeof InvalidDBProxyEndpointStateFaultSchema
>

export const DeleteDBSnapshotResultSchema = v.partial(v.object({ DBSnapshot: DBSnapshotSchema }))

export type DeleteDBSnapshotResultSchema = v.InferOutput<typeof DeleteDBSnapshotResultSchema>

export const InvalidDBSubnetStateFaultSchema = v.any()

export type InvalidDBSubnetStateFaultSchema = v.InferOutput<typeof InvalidDBSubnetStateFaultSchema>

export const DeleteEventSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type DeleteEventSubscriptionResultSchema = v.InferOutput<
  typeof DeleteEventSubscriptionResultSchema
>

export const InvalidEventSubscriptionStateFaultSchema = v.any()

export type InvalidEventSubscriptionStateFaultSchema = v.InferOutput<
  typeof InvalidEventSubscriptionStateFaultSchema
>

export const DeleteGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type DeleteGlobalClusterResultSchema = v.InferOutput<typeof DeleteGlobalClusterResultSchema>

export const InvalidOptionGroupStateFaultSchema = v.any()

export type InvalidOptionGroupStateFaultSchema = v.InferOutput<
  typeof InvalidOptionGroupStateFaultSchema
>

export const DeregisterDBProxyTargetsResponseSchema = v.partial(v.object({}))

export type DeregisterDBProxyTargetsResponseSchema = v.InferOutput<
  typeof DeregisterDBProxyTargetsResponseSchema
>

export const DBProxyTargetNotFoundFaultSchema = v.any()

export type DBProxyTargetNotFoundFaultSchema = v.InferOutput<
  typeof DBProxyTargetNotFoundFaultSchema
>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const AccountQuotaSchema = v.pipe(
  v.partial(
    v.object({
      AccountQuotaName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon RDS quota for this Amazon Web Services account.'),
        ),
      ]),
      Used: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The amount currently used toward the quota maximum.')),
      ]),
      Max: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The maximum allowed value for the quota.')),
      ]),
    }),
  ),
  v.description(
    '<p>Describes a quota for an Amazon Web Services account.</p> <p>The following are account quotas:</p> <ul> <li> <p> <code>AllocatedStorage</code> - The total allocated storage per account, in GiB. The used value is the total allocated storage in the account, in GiB.</p> </li> <li> <p> <code>AuthorizationsPerDBSecurityGroup</code> - The number of ingress rules per DB security group. The used value is the highest number of ingress rules in a DB security group in the account. Other DB security groups in the account might have a lower number of ingress rules.</p> </li> <li> <p> <code>CustomEndpointsPerDBCluster</code> - The number of custom endpoints per DB cluster. The used value is the highest number of custom endpoints in a DB clusters in the account. Other DB clusters in the account might have a lower number of custom endpoints.</p> </li> <li> <p> <code>DBClusterParameterGroups</code> - The number of DB cluster parameter groups per account, excluding default parameter groups. The used value is the count of nondefault DB cluster parameter groups in the account.</p> </li> <li> <p> <code>DBClusterRoles</code> - The number of associated Amazon Web Services Identity and Access Management (IAM) roles per DB cluster. The used value is the highest number of associated IAM roles for a DB cluster in the account. Other DB clusters in the account might have a lower number of associated IAM roles.</p> </li> <li> <p> <code>DBClusters</code> - The number of DB clusters per account. The used value is the count of DB clusters in the account.</p> </li> <li> <p> <code>DBInstanceRoles</code> - The number of associated IAM roles per DB instance. The used value is the highest number of associated IAM roles for a DB instance in the account. Other DB instances in the account might have a lower number of associated IAM roles.</p> </li> <li> <p> <code>DBInstances</code> - The number of DB instances per account. The used value is the count of the DB instances in the account.</p> <p>Amazon RDS DB instances, Amazon Aurora DB instances, Amazon Neptune instances, and Amazon DocumentDB instances apply to this quota.</p> </li> <li> <p> <code>DBParameterGroups</code> - The number of DB parameter groups per account, excluding default parameter groups. The used value is the count of nondefault DB parameter groups in the account.</p> </li> <li> <p> <code>DBSecurityGroups</code> - The number of DB security groups (not VPC security groups) per account, excluding the default security group. The used value is the count of nondefault DB security groups in the account.</p> </li> <li> <p> <code>DBSubnetGroups</code> - The number of DB subnet groups per account. The used value is the count of the DB subnet groups in the account.</p> </li> <li> <p> <code>EventSubscriptions</code> - The number of event subscriptions per account. The used value is the count of the event subscriptions in the account.</p> </li> <li> <p> <code>ManualClusterSnapshots</code> - The number of manual DB cluster snapshots per account. The used value is the count of the manual DB cluster snapshots in the account.</p> </li> <li> <p> <code>ManualSnapshots</code> - The number of manual DB instance snapshots per account. The used value is the count of the manual DB instance snapshots in the account.</p> </li> <li> <p> <code>OptionGroups</code> - The number of DB option groups per account, excluding default option groups. The used value is the count of nondefault DB option groups in the account.</p> </li> <li> <p> <code>ReadReplicasPerMaster</code> - The number of read replicas per DB instance. The used value is the highest number of read replicas for a DB instance in the account. Other DB instances in the account might have a lower number of read replicas.</p> </li> <li> <p> <code>ReservedDBInstances</code> - The number of reserved DB instances per account. The used value is the count of the active reserved DB instances in the account.</p> </li> <li> <p> <code>SubnetsPerDBSubnetGroup</code> - The number of subnets per DB subnet group. The used value is highest number of subnets for a DB subnet group in the account. Other DB subnet groups in the account might have a lower number of subnets.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html">Quotas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html">Quotas for Amazon Aurora</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type AccountQuotaSchema = v.InferOutput<typeof AccountQuotaSchema>

export const AccountQuotaListSchema = v.array(v.intersect([AccountQuotaSchema, v.any()]))

export type AccountQuotaListSchema = v.InferOutput<typeof AccountQuotaListSchema>

export const AccountAttributesMessageSchema = v.pipe(
  v.partial(
    v.object({
      AccountQuotas: v.intersect([
        AccountQuotaListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>AccountQuota</code> objects. Within this list, each quota has a name, a count of usage toward the quota maximum, and a maximum value for the quota.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Data returned by the <b>DescribeAccountAttributes</b> action.'),
)

export type AccountAttributesMessageSchema = v.InferOutput<typeof AccountAttributesMessageSchema>

export const BlueGreenDeploymentListSchema = v.array(BlueGreenDeploymentSchema)

export type BlueGreenDeploymentListSchema = v.InferOutput<typeof BlueGreenDeploymentListSchema>

export const DescribeBlueGreenDeploymentsResponseSchema = v.partial(
  v.object({
    BlueGreenDeployments: v.intersect([
      BlueGreenDeploymentListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of blue/green deployments in the current account and Amazon Web Services Region.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token that can be used in a later <code>DescribeBlueGreenDeployments</code> request.',
        ),
      ),
    ]),
  }),
)

export type DescribeBlueGreenDeploymentsResponseSchema = v.InferOutput<
  typeof DescribeBlueGreenDeploymentsResponseSchema
>

export const FilterValueListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type FilterValueListSchema = v.InferOutput<typeof FilterValueListSchema>

export const FilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the filter. Filter names are case-sensitive.')),
    ]),
    Values: v.intersect([
      FilterValueListSchema,
      v.pipe(
        v.any(),
        v.description('One or more filter values. Filter values are case-sensitive.'),
      ),
    ]),
  }),
  v.description(
    '<p>A filter name and value pair that is used to return a more specific list of results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as IDs. The filters supported by a describe operation are documented with the describe operation.</p> <note> <p>Currently, wildcards are not supported in filters.</p> </note> <p>The following actions can be filtered:</p> <ul> <li> <p> <code>DescribeDBClusterBacktracks</code> </p> </li> <li> <p> <code>DescribeDBClusterEndpoints</code> </p> </li> <li> <p> <code>DescribeDBClusters</code> </p> </li> <li> <p> <code>DescribeDBInstances</code> </p> </li> <li> <p> <code>DescribePendingMaintenanceActions</code> </p> </li> </ul>',
  ),
)

export type FilterSchema = v.InferOutput<typeof FilterSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      CertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique key that identifies a certificate.')),
      ]),
      CertificateType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of the certificate.')),
      ]),
      Thumbprint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The thumbprint of the certificate.')),
      ]),
      ValidFrom: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The starting date from which the certificate is valid.')),
      ]),
      ValidTill: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The final date that the certificate continues to be valid.'),
        ),
      ]),
      CertificateArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the certificate.')),
      ]),
      CustomerOverride: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Whether there is an override for the default certificate identifier.'),
        ),
      ]),
      CustomerOverrideValidTill: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there is an override for the default certificate identifier, when the override expires.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A CA certificate for an Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type CertificateSchema = v.InferOutput<typeof CertificateSchema>

export const CertificateListSchema = v.array(v.intersect([CertificateSchema, v.any()]))

export type CertificateListSchema = v.InferOutput<typeof CertificateListSchema>

export const CertificateMessageSchema = v.pipe(
  v.partial(
    v.object({
      Certificates: v.intersect([
        CertificateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of <code>Certificate</code> objects for the Amazon Web Services account.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeCertificates</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
          ),
        ),
      ]),
    }),
  ),
  v.description('Data returned by the <b>DescribeCertificates</b> action.'),
)

export type CertificateMessageSchema = v.InferOutput<typeof CertificateMessageSchema>

export const DBClusterAutomatedBackupListSchema = v.array(
  v.intersect([DBClusterAutomatedBackupSchema, v.any()]),
)

export type DBClusterAutomatedBackupListSchema = v.InferOutput<
  typeof DBClusterAutomatedBackupListSchema
>

export const DBClusterAutomatedBackupMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token provided in the previous request. If this parameter is specified the response includes only records beyond the marker, up to <code>MaxRecords</code>.',
        ),
      ),
    ]),
    DBClusterAutomatedBackups: v.intersect([
      DBClusterAutomatedBackupListSchema,
      v.pipe(v.any(), v.description('A list of <code>DBClusterAutomatedBackup</code> backups.')),
    ]),
  }),
)

export type DBClusterAutomatedBackupMessageSchema = v.InferOutput<
  typeof DBClusterAutomatedBackupMessageSchema
>

export const DBClusterBacktrackListSchema = v.array(
  v.intersect([DBClusterBacktrackSchema, v.any()]),
)

export type DBClusterBacktrackListSchema = v.InferOutput<typeof DBClusterBacktrackListSchema>

export const DBClusterBacktrackMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token that can be used in a later <code>DescribeDBClusterBacktracks</code> request.',
          ),
        ),
      ]),
      DBClusterBacktracks: v.intersect([
        DBClusterBacktrackListSchema,
        v.pipe(v.any(), v.description('Contains a list of backtracks for the user.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBClusterBacktracks</code> action.',
  ),
)

export type DBClusterBacktrackMessageSchema = v.InferOutput<typeof DBClusterBacktrackMessageSchema>

export const DBClusterBacktrackNotFoundFaultSchema = v.any()

export type DBClusterBacktrackNotFoundFaultSchema = v.InferOutput<
  typeof DBClusterBacktrackNotFoundFaultSchema
>

export const DBClusterEndpointListSchema = v.array(v.intersect([DBClusterEndpointSchema, v.any()]))

export type DBClusterEndpointListSchema = v.InferOutput<typeof DBClusterEndpointListSchema>

export const DBClusterEndpointMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    DBClusterEndpoints: v.intersect([
      DBClusterEndpointListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains the details of the endpoints associated with the cluster and matching any filter conditions.',
        ),
      ),
    ]),
  }),
)

export type DBClusterEndpointMessageSchema = v.InferOutput<typeof DBClusterEndpointMessageSchema>

export const DBClusterParameterGroupListSchema = v.array(
  v.intersect([DBClusterParameterGroupSchema, v.any()]),
)

export type DBClusterParameterGroupListSchema = v.InferOutput<
  typeof DBClusterParameterGroupListSchema
>

export const DBClusterParameterGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBClusterParameterGroups: v.intersect([
        DBClusterParameterGroupListSchema,
        v.pipe(v.any(), v.description('A list of DB cluster parameter groups.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DBClusterParameterGroupsMessageSchema = v.InferOutput<
  typeof DBClusterParameterGroupsMessageSchema
>

export const ApplyMethodSchema = v.picklist(['immediate', 'pending-reboot'])

export type ApplyMethodSchema = v.InferOutput<typeof ApplyMethodSchema>

export const ParameterSchema = v.pipe(
  v.partial(
    v.object({
      ParameterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the name of the parameter.')),
      ]),
      ParameterValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the value of the parameter.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides a description of the parameter.')),
      ]),
      Source: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the source of the parameter value.')),
      ]),
      ApplyType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the engine specific parameters type.')),
      ]),
      DataType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the valid data type for the parameter.')),
      ]),
      AllowedValues: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Specifies the valid range of values for the parameter.')),
      ]),
      IsModifiable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether (<code>true</code>) or not (<code>false</code>) the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed.',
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
      ApplyMethod: v.intersect([
        ApplyMethodSchema,
        v.pipe(v.any(), v.description('Indicates when to apply parameter updates.')),
      ]),
      SupportedEngineModes: v.intersect([
        EngineModeListSchema,
        v.pipe(v.any(), v.description('The valid DB engine modes.')),
      ]),
    }),
  ),
  v.description(
    '<p>This data type is used as a request parameter in the <code>ModifyDBParameterGroup</code> and <code>ResetDBParameterGroup</code> actions.</p> <p>This data type is used as a response element in the <code>DescribeEngineDefaultParameters</code> and <code>DescribeDBParameters</code> actions.</p>',
  ),
)

export type ParameterSchema = v.InferOutput<typeof ParameterSchema>

export const ParametersListSchema = v.array(v.intersect([ParameterSchema, v.any()]))

export type ParametersListSchema = v.InferOutput<typeof ParametersListSchema>

export const DBClusterParameterGroupDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Parameters: v.intersect([
        ParametersListSchema,
        v.pipe(
          v.any(),
          v.description('Provides a list of parameters for the DB cluster parameter group.'),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides details about a DB cluster parameter group including the parameters in the DB cluster parameter group.',
  ),
)

export type DBClusterParameterGroupDetailsSchema = v.InferOutput<
  typeof DBClusterParameterGroupDetailsSchema
>

export const AttributeValueListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type AttributeValueListSchema = v.InferOutput<typeof AttributeValueListSchema>

export const DBClusterSnapshotAttributeSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the manual DB cluster snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon Web Services accounts that have permission to copy or restore the manual DB cluster snapshot. For more information, see the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
          ),
        ),
      ]),
      AttributeValues: v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value(s) for the manual DB cluster snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon Web Services accounts that are authorized to copy or restore the manual DB cluster snapshot. If a value of <code>all</code> is in the list, then the manual DB cluster snapshot is public and available for any Amazon Web Services account to copy or restore.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the name and values of a manual DB cluster snapshot attribute.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB cluster snapshot. For more information, see the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
  ),
)

export type DBClusterSnapshotAttributeSchema = v.InferOutput<
  typeof DBClusterSnapshotAttributeSchema
>

export const DBClusterSnapshotAttributeListSchema = v.array(
  v.intersect([DBClusterSnapshotAttributeSchema, v.any()]),
)

export type DBClusterSnapshotAttributeListSchema = v.InferOutput<
  typeof DBClusterSnapshotAttributeListSchema
>

export const DBClusterSnapshotAttributesResultSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the manual DB cluster snapshot that the attributes apply to.',
          ),
        ),
      ]),
      DBClusterSnapshotAttributes: v.intersect([
        DBClusterSnapshotAttributeListSchema,
        v.pipe(
          v.any(),
          v.description('The list of attributes and values for the manual DB cluster snapshot.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the results of a successful call to the <code>DescribeDBClusterSnapshotAttributes</code> API action.</p> <p>Manual DB cluster snapshot attributes are used to authorize other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot. For more information, see the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
  ),
)

export type DBClusterSnapshotAttributesResultSchema = v.InferOutput<
  typeof DBClusterSnapshotAttributesResultSchema
>

export const DescribeDBClusterSnapshotAttributesResultSchema = v.partial(
  v.object({ DBClusterSnapshotAttributesResult: DBClusterSnapshotAttributesResultSchema }),
)

export type DescribeDBClusterSnapshotAttributesResultSchema = v.InferOutput<
  typeof DescribeDBClusterSnapshotAttributesResultSchema
>

export const DBClusterSnapshotListSchema = v.array(v.intersect([DBClusterSnapshotSchema, v.any()]))

export type DBClusterSnapshotListSchema = v.InferOutput<typeof DBClusterSnapshotListSchema>

export const DBClusterSnapshotMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBClusterSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBClusterSnapshots: v.intersect([
        DBClusterSnapshotListSchema,
        v.pipe(v.any(), v.description('Provides a list of DB cluster snapshots for the user.')),
      ]),
    }),
  ),
  v.description(
    'Provides a list of DB cluster snapshots for the user as the result of a call to the <code>DescribeDBClusterSnapshots</code> action.',
  ),
)

export type DBClusterSnapshotMessageSchema = v.InferOutput<typeof DBClusterSnapshotMessageSchema>

export const DBClusterListSchema = v.array(v.intersect([DBClusterSchema, v.any()]))

export type DBClusterListSchema = v.InferOutput<typeof DBClusterListSchema>

export const DBClusterMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token that can be used in a later <code>DescribeDBClusters</code> request.',
          ),
        ),
      ]),
      DBClusters: v.intersect([
        DBClusterListSchema,
        v.pipe(v.any(), v.description('Contains a list of DB clusters for the user.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBClusters</code> action.',
  ),
)

export type DBClusterMessageSchema = v.InferOutput<typeof DBClusterMessageSchema>

export const DBEngineVersionListSchema = v.array(v.intersect([DBEngineVersionSchema, v.any()]))

export type DBEngineVersionListSchema = v.InferOutput<typeof DBEngineVersionListSchema>

export const DBEngineVersionMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBEngineVersions: v.intersect([
        DBEngineVersionListSchema,
        v.pipe(v.any(), v.description('A list of <code>DBEngineVersion</code> elements.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBEngineVersions</code> action.',
  ),
)

export type DBEngineVersionMessageSchema = v.InferOutput<typeof DBEngineVersionMessageSchema>

export const DBInstanceAutomatedBackupListSchema = v.array(
  v.intersect([DBInstanceAutomatedBackupSchema, v.any()]),
)

export type DBInstanceAutomatedBackupListSchema = v.InferOutput<
  typeof DBInstanceAutomatedBackupListSchema
>

export const DBInstanceAutomatedBackupMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBInstanceAutomatedBackups: v.intersect([
        DBInstanceAutomatedBackupListSchema,
        v.pipe(
          v.any(),
          v.description('A list of <code>DBInstanceAutomatedBackup</code> instances.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBInstanceAutomatedBackups</code> action.',
  ),
)

export type DBInstanceAutomatedBackupMessageSchema = v.InferOutput<
  typeof DBInstanceAutomatedBackupMessageSchema
>

export const DBInstanceListSchema = v.array(v.intersect([DBInstanceSchema, v.any()]))

export type DBInstanceListSchema = v.InferOutput<typeof DBInstanceListSchema>

export const DBInstanceMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
          ),
        ),
      ]),
      DBInstances: v.intersect([
        DBInstanceListSchema,
        v.pipe(v.any(), v.description('A list of <code>DBInstance</code> instances.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBInstances</code> action.',
  ),
)

export type DBInstanceMessageSchema = v.InferOutput<typeof DBInstanceMessageSchema>

export const DescribeDBLogFilesDetailsSchema = v.pipe(
  v.partial(
    v.object({
      LogFileName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the log file for the specified DB instance.')),
      ]),
      LastWritten: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('A POSIX timestamp when the last log entry was written.')),
      ]),
      Size: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The size, in bytes, of the log file for the specified DB instance.'),
        ),
      ]),
    }),
  ),
  v.description('This data type is used as a response element to <code>DescribeDBLogFiles</code>.'),
)

export type DescribeDBLogFilesDetailsSchema = v.InferOutput<typeof DescribeDBLogFilesDetailsSchema>

export const DescribeDBLogFilesListSchema = v.array(
  v.intersect([DescribeDBLogFilesDetailsSchema, v.any()]),
)

export type DescribeDBLogFilesListSchema = v.InferOutput<typeof DescribeDBLogFilesListSchema>

export const DescribeDBLogFilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DescribeDBLogFiles: v.intersect([
        DescribeDBLogFilesListSchema,
        v.pipe(v.any(), v.description('The DB log files returned.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token that can be used in a later <code>DescribeDBLogFiles</code> request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The response from a call to <code>DescribeDBLogFiles</code>.'),
)

export type DescribeDBLogFilesResponseSchema = v.InferOutput<
  typeof DescribeDBLogFilesResponseSchema
>

export const DBParameterGroupListSchema = v.array(v.intersect([DBParameterGroupSchema, v.any()]))

export type DBParameterGroupListSchema = v.InferOutput<typeof DBParameterGroupListSchema>

export const DBParameterGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBParameterGroups: v.intersect([
        DBParameterGroupListSchema,
        v.pipe(v.any(), v.description('A list of <code>DBParameterGroup</code> instances.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBParameterGroups</code> action.',
  ),
)

export type DBParameterGroupsMessageSchema = v.InferOutput<typeof DBParameterGroupsMessageSchema>

export const DBParameterGroupDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Parameters: v.intersect([
        ParametersListSchema,
        v.pipe(v.any(), v.description('A list of <code>Parameter</code> values.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBParameters</code> action.',
  ),
)

export type DBParameterGroupDetailsSchema = v.InferOutput<typeof DBParameterGroupDetailsSchema>

export const DBProxyListSchema = v.array(DBProxySchema)

export type DBProxyListSchema = v.InferOutput<typeof DBProxyListSchema>

export const DescribeDBProxiesResponseSchema = v.partial(
  v.object({
    DBProxies: v.intersect([
      DBProxyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A return value representing an arbitrary number of <code>DBProxy</code> data structures.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBProxiesResponseSchema = v.InferOutput<typeof DescribeDBProxiesResponseSchema>

export const DBProxyEndpointListSchema = v.array(DBProxyEndpointSchema)

export type DBProxyEndpointListSchema = v.InferOutput<typeof DBProxyEndpointListSchema>

export const DescribeDBProxyEndpointsResponseSchema = v.partial(
  v.object({
    DBProxyEndpoints: v.intersect([
      DBProxyEndpointListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of <code>ProxyEndpoint</code> objects returned by the API operation.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBProxyEndpointsResponseSchema = v.InferOutput<
  typeof DescribeDBProxyEndpointsResponseSchema
>

export const ConnectionPoolConfigurationInfoSchema = v.pipe(
  v.partial(
    v.object({
      MaxConnectionsPercent: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum size of the connection pool for each target in a target group. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group.',
          ),
        ),
      ]),
      MaxIdleConnectionsPercent: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Controls how actively the proxy closes idle database connections in the connection pool. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group. With a high value, the proxy leaves a high percentage of idle database connections open. A low value causes the proxy to close more idle connections and return them to the database.',
          ),
        ),
      ]),
      ConnectionBorrowTimeout: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of seconds for a proxy to wait for a connection to become available in the connection pool. Only applies when the proxy has opened its maximum number of connections and all connections are busy with client sessions.',
          ),
        ),
      ]),
      SessionPinningFilters: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each item in the list represents a class of SQL operations that normally cause all later statements in a session using a proxy to be pinned to the same underlying database connection. Including an item in the list exempts that class of SQL operations from the pinning behavior. This setting is only supported for MySQL engine family databases. Currently, the only allowed value is <code>EXCLUDE_VARIABLE_SETS</code>.',
          ),
        ),
      ]),
      InitQuery: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more SQL statements for the proxy to run when opening each new database connection. Typically used with <code>SET</code> statements to make sure that each connection has identical settings such as time zone and character set. This setting is empty by default. For multiple statements, use semicolons as the separator. You can also include multiple variables in a single <code>SET</code> statement, such as <code>SET x=1, y=2</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Displays the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTarget</code>.',
  ),
)

export type ConnectionPoolConfigurationInfoSchema = v.InferOutput<
  typeof ConnectionPoolConfigurationInfoSchema
>

export const DBProxyTargetGroupSchema = v.pipe(
  v.partial(
    v.object({
      DBProxyName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier for the RDS proxy associated with this target group.'),
        ),
      ]),
      TargetGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the target group. This name must be unique for all target groups owned by your Amazon Web Services account in the specified Amazon Web Services Region.',
          ),
        ),
      ]),
      TargetGroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) representing the target group.'),
        ),
      ]),
      IsDefault: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether this target group is the first one used for connection requests by the associated proxy. Because each proxy is currently associated with a single target group, currently this setting is always <code>true</code>.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of this target group. A status of <code>available</code> means the target group is correctly associated with a database. Other values indicate that you must wait for the target group to be ready, or take some action to resolve an issue.',
          ),
        ),
      ]),
      ConnectionPoolConfig: v.intersect([
        ConnectionPoolConfigurationInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The settings that determine the size and behavior of the connection pool for the target group.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the target group was first created.'),
        ),
      ]),
      UpdatedDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date and time when the target group was last updated.')),
      ]),
    }),
  ),
  v.description(
    '<p>Represents a set of RDS DB instances, Aurora DB clusters, or both that a proxy can connect to. Currently, each target group is associated with exactly one RDS DB instance or Aurora DB cluster.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyTargetGroups</code> action.</p>',
  ),
)

export type DBProxyTargetGroupSchema = v.InferOutput<typeof DBProxyTargetGroupSchema>

export const TargetGroupListSchema = v.array(DBProxyTargetGroupSchema)

export type TargetGroupListSchema = v.InferOutput<typeof TargetGroupListSchema>

export const DescribeDBProxyTargetGroupsResponseSchema = v.partial(
  v.object({
    TargetGroups: v.intersect([
      TargetGroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An arbitrary number of <code>DBProxyTargetGroup</code> objects, containing details of the corresponding target groups.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBProxyTargetGroupsResponseSchema = v.InferOutput<
  typeof DescribeDBProxyTargetGroupsResponseSchema
>

export const TargetTypeSchema = v.picklist([
  'RDS_INSTANCE',
  'RDS_SERVERLESS_ENDPOINT',
  'TRACKED_CLUSTER',
])

export type TargetTypeSchema = v.InferOutput<typeof TargetTypeSchema>

export const TargetRoleSchema = v.picklist(['READ_WRITE', 'READ_ONLY', 'UNKNOWN'])

export type TargetRoleSchema = v.InferOutput<typeof TargetRoleSchema>

export const TargetStateSchema = v.picklist(['REGISTERING', 'AVAILABLE', 'UNAVAILABLE'])

export type TargetStateSchema = v.InferOutput<typeof TargetStateSchema>

export const TargetHealthReasonSchema = v.picklist([
  'UNREACHABLE',
  'CONNECTION_FAILED',
  'AUTH_FAILURE',
  'PENDING_PROXY_CAPACITY',
  'INVALID_REPLICATION_STATE',
])

export type TargetHealthReasonSchema = v.InferOutput<typeof TargetHealthReasonSchema>

export const TargetHealthSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        TargetStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current state of the connection health lifecycle for the RDS Proxy target. The following is a typical lifecycle example for the states of an RDS Proxy target:</p> <p> <code>registering</code> &gt; <code>unavailable</code> &gt; <code>available</code> &gt; <code>unavailable</code> &gt; <code>available</code> </p>',
          ),
        ),
      ]),
      Reason: v.intersect([
        TargetHealthReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for the current health <code>State</code> of the RDS Proxy target.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the health of the RDS Proxy target. If the <code>State</code> is <code>AVAILABLE</code>, a description is not included.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the connection health of an RDS Proxy target.'),
)

export type TargetHealthSchema = v.InferOutput<typeof TargetHealthSchema>

export const DBProxyTargetSchema = v.pipe(
  v.partial(
    v.object({
      TargetArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the RDS DB instance or Aurora DB cluster.',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The writer endpoint for the RDS DB instance or Aurora DB cluster.'),
        ),
      ]),
      TrackedClusterId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB cluster identifier when the target represents an Aurora DB cluster. This field is blank when the target represents an RDS DB instance.',
          ),
        ),
      ]),
      RdsResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier representing the target. It can be the instance identifier for an RDS DB instance, or the cluster identifier for an Aurora DB cluster.',
          ),
        ),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port that the RDS Proxy uses to connect to the target RDS DB instance or Aurora DB cluster.',
          ),
        ),
      ]),
      Type: v.intersect([
        TargetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the kind of database, such as an RDS DB instance or an Aurora DB cluster, that the target represents.',
          ),
        ),
      ]),
      Role: v.intersect([
        TargetRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the target of the proxy can be used for read/write or read-only operations.',
          ),
        ),
      ]),
      TargetHealth: v.intersect([
        TargetHealthSchema,
        v.pipe(
          v.any(),
          v.description('Information about the connection health of the RDS Proxy target.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the details for an RDS Proxy target. It represents an RDS DB instance or Aurora DB cluster that the proxy can connect to. One or more targets are associated with an RDS Proxy target group.</p> <p>This data type is used as a response element in the <code>DescribeDBProxyTargets</code> action.</p>',
  ),
)

export type DBProxyTargetSchema = v.InferOutput<typeof DBProxyTargetSchema>

export const TargetListSchema = v.array(DBProxyTargetSchema)

export type TargetListSchema = v.InferOutput<typeof TargetListSchema>

export const DescribeDBProxyTargetsResponseSchema = v.partial(
  v.object({
    Targets: v.intersect([
      TargetListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An arbitrary number of <code>DBProxyTarget</code> objects, containing details of the corresponding targets.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBProxyTargetsResponseSchema = v.InferOutput<
  typeof DescribeDBProxyTargetsResponseSchema
>

export const DBSecurityGroupsSchema = v.array(v.intersect([DBSecurityGroupSchema, v.any()]))

export type DBSecurityGroupsSchema = v.InferOutput<typeof DBSecurityGroupsSchema>

export const DBSecurityGroupMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBSecurityGroups: v.intersect([
        DBSecurityGroupsSchema,
        v.pipe(v.any(), v.description('A list of <code>DBSecurityGroup</code> instances.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBSecurityGroups</code> action.',
  ),
)

export type DBSecurityGroupMessageSchema = v.InferOutput<typeof DBSecurityGroupMessageSchema>

export const DBSnapshotAttributeSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the manual DB snapshot attribute.</p> <p>The attribute named <code>restore</code> refers to the list of Amazon Web Services accounts that have permission to copy or restore the manual DB cluster snapshot. For more information, see the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
          ),
        ),
      ]),
      AttributeValues: v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value or values for the manual DB snapshot attribute.</p> <p>If the <code>AttributeName</code> field is set to <code>restore</code>, then this element returns a list of IDs of the Amazon Web Services accounts that are authorized to copy or restore the manual DB snapshot. If a value of <code>all</code> is in the list, then the manual DB snapshot is public and available for any Amazon Web Services account to copy or restore.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the name and values of a manual DB snapshot attribute</p> <p>Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to restore a manual DB snapshot. For more information, see the <code>ModifyDBSnapshotAttribute</code> API.</p>',
  ),
)

export type DBSnapshotAttributeSchema = v.InferOutput<typeof DBSnapshotAttributeSchema>

export const DBSnapshotAttributeListSchema = v.array(
  v.intersect([DBSnapshotAttributeSchema, v.any()]),
)

export type DBSnapshotAttributeListSchema = v.InferOutput<typeof DBSnapshotAttributeListSchema>

export const DBSnapshotAttributesResultSchema = v.pipe(
  v.partial(
    v.object({
      DBSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the manual DB snapshot that the attributes apply to.'),
        ),
      ]),
      DBSnapshotAttributes: v.intersect([
        DBSnapshotAttributeListSchema,
        v.pipe(
          v.any(),
          v.description('The list of attributes and values for the manual DB snapshot.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the results of a successful call to the <code>DescribeDBSnapshotAttributes</code> API action.</p> <p>Manual DB snapshot attributes are used to authorize other Amazon Web Services accounts to copy or restore a manual DB snapshot. For more information, see the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
  ),
)

export type DBSnapshotAttributesResultSchema = v.InferOutput<
  typeof DBSnapshotAttributesResultSchema
>

export const DescribeDBSnapshotAttributesResultSchema = v.partial(
  v.object({ DBSnapshotAttributesResult: DBSnapshotAttributesResultSchema }),
)

export type DescribeDBSnapshotAttributesResultSchema = v.InferOutput<
  typeof DescribeDBSnapshotAttributesResultSchema
>

export const DBSnapshotListSchema = v.array(v.intersect([DBSnapshotSchema, v.any()]))

export type DBSnapshotListSchema = v.InferOutput<typeof DBSnapshotListSchema>

export const DBSnapshotMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBSnapshots: v.intersect([
        DBSnapshotListSchema,
        v.pipe(v.any(), v.description('A list of <code>DBSnapshot</code> instances.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBSnapshots</code> action.',
  ),
)

export type DBSnapshotMessageSchema = v.InferOutput<typeof DBSnapshotMessageSchema>

export const DBSubnetGroupsSchema = v.array(v.intersect([DBSubnetGroupSchema, v.any()]))

export type DBSubnetGroupsSchema = v.InferOutput<typeof DBSubnetGroupsSchema>

export const DBSubnetGroupMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBSubnetGroups: v.intersect([
        DBSubnetGroupsSchema,
        v.pipe(v.any(), v.description('A list of <code>DBSubnetGroup</code> instances.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeDBSubnetGroups</code> action.',
  ),
)

export type DBSubnetGroupMessageSchema = v.InferOutput<typeof DBSubnetGroupMessageSchema>

export const EngineDefaultsSchema = v.pipe(
  v.partial(
    v.object({
      DBParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the DB parameter group family that the engine default parameters apply to.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous EngineDefaults request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
          ),
        ),
      ]),
      Parameters: v.intersect([
        ParametersListSchema,
        v.pipe(v.any(), v.description('Contains a list of engine default parameters.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeEngineDefaultParameters</code> action.',
  ),
)

export type EngineDefaultsSchema = v.InferOutput<typeof EngineDefaultsSchema>

export const DescribeEngineDefaultClusterParametersResultSchema = v.partial(
  v.object({ EngineDefaults: EngineDefaultsSchema }),
)

export type DescribeEngineDefaultClusterParametersResultSchema = v.InferOutput<
  typeof DescribeEngineDefaultClusterParametersResultSchema
>

export const DescribeEngineDefaultParametersResultSchema = v.partial(
  v.object({ EngineDefaults: EngineDefaultsSchema }),
)

export type DescribeEngineDefaultParametersResultSchema = v.InferOutput<
  typeof DescribeEngineDefaultParametersResultSchema
>

export const EventCategoriesMapSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source type that the returned categories belong to')),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(v.any(), v.description('The event categories for the specified source type')),
      ]),
    }),
  ),
  v.description(
    'Contains the results of a successful invocation of the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeEventCategories.html">DescribeEventCategories</a> operation.',
  ),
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
        v.pipe(v.any(), v.description('A list of <code>EventCategoriesMap</code> data types.')),
      ]),
    }),
  ),
  v.description('Data returned from the <code>DescribeEventCategories</code> operation.'),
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
            'An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      EventSubscriptionsList: v.intersect([
        EventSubscriptionsListSchema,
        v.pipe(v.any(), v.description('A list of EventSubscriptions data types.')),
      ]),
    }),
  ),
  v.description('Data returned by the <b>DescribeEventSubscriptions</b> action.'),
)

export type EventSubscriptionsMessageSchema = v.InferOutput<typeof EventSubscriptionsMessageSchema>

export const SourceTypeSchema = v.picklist([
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

export type SourceTypeSchema = v.InferOutput<typeof SourceTypeSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      SourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the identifier for the source of the event.')),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(v.any(), v.description('Specifies the source type for this event.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Provides the text of this event.')),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(v.any(), v.description('Specifies the category for the event.')),
      ]),
      Date: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('Specifies the date and time of the event.')),
      ]),
      SourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the event.')),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> action.',
  ),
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
            'An optional pagination token provided by a previous Events request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      Events: v.intersect([
        EventListSchema,
        v.pipe(v.any(), v.description('A list of <code>Event</code> instances.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeEvents</code> action.',
  ),
)

export type EventsMessageSchema = v.InferOutput<typeof EventsMessageSchema>

export const ExportTasksListSchema = v.array(v.intersect([ExportTaskSchema, v.any()]))

export type ExportTasksListSchema = v.InferOutput<typeof ExportTasksListSchema>

export const ExportTasksMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token that can be used in a later <code>DescribeExportTasks</code> request. A marker is used for pagination to identify the location to begin output for the next response of <code>DescribeExportTasks</code>.',
        ),
      ),
    ]),
    ExportTasks: v.intersect([
      ExportTasksListSchema,
      v.pipe(
        v.any(),
        v.description('Information about an export of a snapshot or cluster to Amazon S3.'),
      ),
    ]),
  }),
)

export type ExportTasksMessageSchema = v.InferOutput<typeof ExportTasksMessageSchema>

export const GlobalClusterListSchema = v.array(v.intersect([GlobalClusterSchema, v.any()]))

export type GlobalClusterListSchema = v.InferOutput<typeof GlobalClusterListSchema>

export const GlobalClustersMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeGlobalClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    GlobalClusters: v.intersect([
      GlobalClusterListSchema,
      v.pipe(v.any(), v.description('The list of global clusters returned by this request.')),
    ]),
  }),
)

export type GlobalClustersMessageSchema = v.InferOutput<typeof GlobalClustersMessageSchema>

export const OptionsDependedOnSchema = v.array(v.intersect([StringSchema, v.any()]))

export type OptionsDependedOnSchema = v.InferOutput<typeof OptionsDependedOnSchema>

export const OptionsConflictsWithSchema = v.array(v.intersect([StringSchema, v.any()]))

export type OptionsConflictsWithSchema = v.InferOutput<typeof OptionsConflictsWithSchema>

export const MinimumEngineVersionPerAllowedValueSchema = v.pipe(
  v.partial(
    v.object({
      AllowedValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The allowed value for an option setting.')),
      ]),
      MinimumEngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The minimum DB engine version required for the allowed value.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The minimum DB engine version required for each corresponding allowed value for an option setting.',
  ),
)

export type MinimumEngineVersionPerAllowedValueSchema = v.InferOutput<
  typeof MinimumEngineVersionPerAllowedValueSchema
>

export const MinimumEngineVersionPerAllowedValueListSchema = v.array(
  v.intersect([MinimumEngineVersionPerAllowedValueSchema, v.any()]),
)

export type MinimumEngineVersionPerAllowedValueListSchema = v.InferOutput<
  typeof MinimumEngineVersionPerAllowedValueListSchema
>

export const OptionGroupOptionSettingSchema = v.pipe(
  v.partial(
    v.object({
      SettingName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the option group option.')),
      ]),
      SettingDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the option group option.')),
      ]),
      DefaultValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The default value for the option group option.')),
      ]),
      ApplyType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The DB engine specific parameter type for the option group option.'),
        ),
      ]),
      AllowedValues: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the acceptable values for the option group option.'),
        ),
      ]),
      IsModifiable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean value where true indicates that this option group option can be changed from the default value.',
          ),
        ),
      ]),
      IsRequired: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean value where true indicates that a value must be specified for this option setting of the option group option.',
          ),
        ),
      ]),
      MinimumEngineVersionPerAllowedValue: v.intersect([
        MinimumEngineVersionPerAllowedValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum DB engine version required for the corresponding allowed value for this option setting.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Option group option settings are used to display settings available for each option with their default values and other information. These values are used with the DescribeOptionGroupOptions action.',
  ),
)

export type OptionGroupOptionSettingSchema = v.InferOutput<typeof OptionGroupOptionSettingSchema>

export const OptionGroupOptionSettingsListSchema = v.array(
  v.intersect([OptionGroupOptionSettingSchema, v.any()]),
)

export type OptionGroupOptionSettingsListSchema = v.InferOutput<
  typeof OptionGroupOptionSettingsListSchema
>

export const OptionVersionSchema = v.pipe(
  v.partial(
    v.object({
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the option.')),
      ]),
      IsDefault: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if the version is the default version of the option, and otherwise false.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The version for an option. Option group option versions are returned by the <code>DescribeOptionGroupOptions</code> action.',
  ),
)

export type OptionVersionSchema = v.InferOutput<typeof OptionVersionSchema>

export const OptionGroupOptionVersionsListSchema = v.array(
  v.intersect([OptionVersionSchema, v.any()]),
)

export type OptionGroupOptionVersionsListSchema = v.InferOutput<
  typeof OptionGroupOptionVersionsListSchema
>

export const OptionGroupOptionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the option.'))]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the option.')),
      ]),
      EngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the engine that this option can be applied to.'),
        ),
      ]),
      MajorEngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the major engine version that the option is available for.'),
        ),
      ]),
      MinimumRequiredMinorEngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The minimum required engine version for the option to be applied.'),
        ),
      ]),
      PortRequired: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether the option requires a port.')),
      ]),
      DefaultPort: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the option requires a port, specifies the default port for the option.',
          ),
        ),
      ]),
      OptionsDependedOn: v.intersect([
        OptionsDependedOnSchema,
        v.pipe(v.any(), v.description('The options that are prerequisites for this option.')),
      ]),
      OptionsConflictsWith: v.intersect([
        OptionsConflictsWithSchema,
        v.pipe(v.any(), v.description('The options that conflict with this option.')),
      ]),
      Persistent: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Persistent options can't be removed from an option group while DB instances are associated with the option group. If you disassociate all DB instances from the option group, your can remove the persistent option from the option group.",
          ),
        ),
      ]),
      Permanent: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Permanent options can never be removed from an option group. An option group containing a permanent option can't be removed from a DB instance.",
          ),
        ),
      ]),
      RequiresAutoMinorEngineVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If true, you must enable the Auto Minor Version Upgrade setting for your DB instance before you can use this option. You can enable Auto Minor Version Upgrade when you first create your DB instance, or by modifying your DB instance later.',
          ),
        ),
      ]),
      VpcOnly: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If true, you can only use this option with a DB instance that is in a VPC.',
          ),
        ),
      ]),
      SupportsOptionVersionDowngrade: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If true, you can change the option to an earlier version of the option. This only applies to options that have different versions available.',
          ),
        ),
      ]),
      OptionGroupOptionSettings: v.intersect([
        OptionGroupOptionSettingsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option settings that are available (and the default value) for each option in an option group.',
          ),
        ),
      ]),
      OptionGroupOptionVersions: v.intersect([
        OptionGroupOptionVersionsListSchema,
        v.pipe(v.any(), v.description('The versions that are available for the option.')),
      ]),
      CopyableCrossAccount: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the option can be copied across Amazon Web Services accounts.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Available option.'),
)

export type OptionGroupOptionSchema = v.InferOutput<typeof OptionGroupOptionSchema>

export const OptionGroupOptionsListSchema = v.pipe(
  v.array(v.intersect([OptionGroupOptionSchema, v.any()])),
  v.description('List of available option group options.'),
)

export type OptionGroupOptionsListSchema = v.InferOutput<typeof OptionGroupOptionsListSchema>

export const OptionGroupOptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      OptionGroupOptions: OptionGroupOptionsListSchema,
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type OptionGroupOptionsMessageSchema = v.InferOutput<typeof OptionGroupOptionsMessageSchema>

export const OptionGroupsListSchema = v.array(v.intersect([OptionGroupSchema, v.any()]))

export type OptionGroupsListSchema = v.InferOutput<typeof OptionGroupsListSchema>

export const OptionGroupsSchema = v.pipe(
  v.partial(
    v.object({
      OptionGroupsList: v.intersect([
        OptionGroupsListSchema,
        v.pipe(v.any(), v.description('List of option groups.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('List of option groups.'),
)

export type OptionGroupsSchema = v.InferOutput<typeof OptionGroupsSchema>

export const AvailabilityZoneListSchema = v.array(v.intersect([AvailabilityZoneSchema, v.any()]))

export type AvailabilityZoneListSchema = v.InferOutput<typeof AvailabilityZoneListSchema>

export const AvailableProcessorFeatureSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the processor feature. Valid names are <code>coreCount</code> and <code>threadsPerCore</code>.',
          ),
        ),
      ]),
      DefaultValue: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The default value for the processor feature of the DB instance class.'),
        ),
      ]),
      AllowedValues: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The allowed values for the processor feature of the DB instance class.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the available processor feature information for the DB instance class of a DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html#USER_ConfigureProcessor">Configuring the Processor of the DB Instance Class</a> in the <i>Amazon RDS User Guide. </i> </p>',
  ),
)

export type AvailableProcessorFeatureSchema = v.InferOutput<typeof AvailableProcessorFeatureSchema>

export const AvailableProcessorFeatureListSchema = v.array(
  v.intersect([AvailableProcessorFeatureSchema, v.any()]),
)

export type AvailableProcessorFeatureListSchema = v.InferOutput<
  typeof AvailableProcessorFeatureListSchema
>

export const ActivityStreamModeListSchema = v.array(StringSchema)

export type ActivityStreamModeListSchema = v.InferOutput<typeof ActivityStreamModeListSchema>

export const OrderableDBInstanceOptionSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The engine type of a DB instance.')),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The engine version of a DB instance.')),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DB instance class for a DB instance.')),
      ]),
      LicenseModel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The license model for a DB instance.')),
      ]),
      AvailabilityZoneGroup: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Availability Zone group for a DB instance.')),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZoneListSchema,
        v.pipe(v.any(), v.description('A list of Availability Zones for a DB instance.')),
      ]),
      MultiAZCapable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether a DB instance is Multi-AZ capable.')),
      ]),
      ReadReplicaCapable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether a DB instance can have a read replica.')),
      ]),
      Vpc: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether a DB instance is in a VPC.')),
      ]),
      SupportsStorageEncryption: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a DB instance supports encrypted storage.'),
        ),
      ]),
      StorageType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the storage type for a DB instance.')),
      ]),
      SupportsIops: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a DB instance supports provisioned IOPS.'),
        ),
      ]),
      SupportsEnhancedMonitoring: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether a DB instance supports Enhanced Monitoring at intervals from 1 to 60 seconds.',
          ),
        ),
      ]),
      SupportsIAMDatabaseAuthentication: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a DB instance supports IAM database authentication.'),
        ),
      ]),
      SupportsPerformanceInsights: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('True if a DB instance supports Performance Insights, otherwise false.'),
        ),
      ]),
      MinStorageSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Minimum storage size for a DB instance.')),
      ]),
      MaxStorageSize: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Maximum storage size for a DB instance.')),
      ]),
      MinIopsPerDbInstance: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Minimum total provisioned IOPS for a DB instance.')),
      ]),
      MaxIopsPerDbInstance: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Maximum total provisioned IOPS for a DB instance.')),
      ]),
      MinIopsPerGib: v.intersect([
        DoubleOptionalSchema,
        v.pipe(v.any(), v.description('Minimum provisioned IOPS per GiB for a DB instance.')),
      ]),
      MaxIopsPerGib: v.intersect([
        DoubleOptionalSchema,
        v.pipe(v.any(), v.description('Maximum provisioned IOPS per GiB for a DB instance.')),
      ]),
      AvailableProcessorFeatures: v.intersect([
        AvailableProcessorFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the available processor features for the DB instance class of a DB instance.',
          ),
        ),
      ]),
      SupportedEngineModes: v.intersect([
        EngineModeListSchema,
        v.pipe(v.any(), v.description('A list of the supported DB engine modes.')),
      ]),
      SupportsStorageAutoscaling: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether Amazon RDS can automatically scale storage for DB instances that use the specified DB instance class.',
          ),
        ),
      ]),
      SupportsKerberosAuthentication: v.intersect([
        BooleanOptionalSchema,
        v.pipe(v.any(), v.description('Whether a DB instance supports Kerberos Authentication.')),
      ]),
      OutpostCapable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether a DB instance supports RDS on Outposts.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
      SupportedActivityStreamModes: v.intersect([
        ActivityStreamModeListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The list of supported modes for Database Activity Streams. Aurora PostgreSQL returns the value <code>[sync, async]</code>. Aurora MySQL and RDS for Oracle return <code>[async]</code> only. If Database Activity Streams isn't supported, the return value is an empty list.",
          ),
        ),
      ]),
      SupportsGlobalDatabases: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether you can use Aurora global databases with a specific combination of other DB engine attributes.',
          ),
        ),
      ]),
      SupportsClusters: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether DB instances can be configured as a Multi-AZ DB cluster.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ deployments with two readable standby DB instances</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
      SupportedNetworkTypes: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network types supported by the DB instance (<code>IPV4</code> or <code>DUAL</code>).</p> <p>A DB instance can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
      SupportsStorageThroughput: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether a DB instance supports storage throughput.'),
        ),
      ]),
      MinStorageThroughputPerDbInstance: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Minimum storage throughput for a DB instance.')),
      ]),
      MaxStorageThroughputPerDbInstance: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('Maximum storage throughput for a DB instance.')),
      ]),
      MinStorageThroughputPerIops: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Minimum storage throughput to provisioned IOPS ratio for a DB instance.'),
        ),
      ]),
      MaxStorageThroughputPerIops: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description('Maximum storage throughput to provisioned IOPS ratio for a DB instance.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains a list of available options for a DB instance.</p> <p>This data type is used as a response element in the <code>DescribeOrderableDBInstanceOptions</code> action.</p>',
  ),
)

export type OrderableDBInstanceOptionSchema = v.InferOutput<typeof OrderableDBInstanceOptionSchema>

export const OrderableDBInstanceOptionsListSchema = v.array(
  v.intersect([OrderableDBInstanceOptionSchema, v.any()]),
)

export type OrderableDBInstanceOptionsListSchema = v.InferOutput<
  typeof OrderableDBInstanceOptionsListSchema
>

export const OrderableDBInstanceOptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      OrderableDBInstanceOptions: v.intersect([
        OrderableDBInstanceOptionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>OrderableDBInstanceOption</code> structure containing information about orderable options for the DB instance.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous OrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeOrderableDBInstanceOptions</code> action.',
  ),
)

export type OrderableDBInstanceOptionsMessageSchema = v.InferOutput<
  typeof OrderableDBInstanceOptionsMessageSchema
>

export const PendingMaintenanceActionsSchema = v.array(
  v.intersect([ResourcePendingMaintenanceActionsSchema, v.any()]),
)

export type PendingMaintenanceActionsSchema = v.InferOutput<typeof PendingMaintenanceActionsSchema>

export const PendingMaintenanceActionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      PendingMaintenanceActions: v.intersect([
        PendingMaintenanceActionsSchema,
        v.pipe(
          v.any(),
          v.description('A list of the pending maintenance actions for the resource.'),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Data returned from the <b>DescribePendingMaintenanceActions</b> action.'),
)

export type PendingMaintenanceActionsMessageSchema = v.InferOutput<
  typeof PendingMaintenanceActionsMessageSchema
>

export const DoubleSchema = v.number()

export type DoubleSchema = v.InferOutput<typeof DoubleSchema>

export const RecurringChargeSchema = v.pipe(
  v.partial(
    v.object({
      RecurringChargeAmount: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The amount of the recurring charge.')),
      ]),
      RecurringChargeFrequency: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The frequency of the recurring charge.')),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <code>DescribeReservedDBInstances</code> and <code>DescribeReservedDBInstancesOfferings</code> actions.',
  ),
)

export type RecurringChargeSchema = v.InferOutput<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = v.array(v.intersect([RecurringChargeSchema, v.any()]))

export type RecurringChargeListSchema = v.InferOutput<typeof RecurringChargeListSchema>

export const ReservedDBInstanceSchema = v.pipe(
  v.partial(
    v.object({
      ReservedDBInstanceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the reservation.')),
      ]),
      ReservedDBInstancesOfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The offering identifier.')),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DB instance class for the reserved DB instance.')),
      ]),
      StartTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time the reservation started.')),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The duration of the reservation in seconds.')),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The fixed price charged for this reserved DB instance.')),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The hourly price charged for this reserved DB instance.')),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The currency code for the reserved DB instance.')),
      ]),
      DBInstanceCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of reserved DB instances.')),
      ]),
      ProductDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the reserved DB instance.')),
      ]),
      OfferingType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The offering type of this reserved DB instance.')),
      ]),
      MultiAZ: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates if the reservation applies to Multi-AZ deployments.'),
        ),
      ]),
      State: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The state of the reserved DB instance.')),
      ]),
      RecurringCharges: v.intersect([
        RecurringChargeListSchema,
        v.pipe(
          v.any(),
          v.description('The recurring price charged to run this reserved DB instance.'),
        ),
      ]),
      ReservedDBInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the reserved DB instance.'),
        ),
      ]),
      LeaseId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the lease associated with the reserved DB instance.</p> <note> <p>Amazon Web Services Support might request the lease ID for an issue related to a reserved DB instance.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <code>DescribeReservedDBInstances</code> and <code>PurchaseReservedDBInstancesOffering</code> actions.',
  ),
)

export type ReservedDBInstanceSchema = v.InferOutput<typeof ReservedDBInstanceSchema>

export const ReservedDBInstanceListSchema = v.array(
  v.intersect([ReservedDBInstanceSchema, v.any()]),
)

export type ReservedDBInstanceListSchema = v.InferOutput<typeof ReservedDBInstanceListSchema>

export const ReservedDBInstanceMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      ReservedDBInstances: v.intersect([
        ReservedDBInstanceListSchema,
        v.pipe(v.any(), v.description('A list of reserved DB instances.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeReservedDBInstances</code> action.',
  ),
)

export type ReservedDBInstanceMessageSchema = v.InferOutput<typeof ReservedDBInstanceMessageSchema>

export const ReservedDBInstanceNotFoundFaultSchema = v.any()

export type ReservedDBInstanceNotFoundFaultSchema = v.InferOutput<
  typeof ReservedDBInstanceNotFoundFaultSchema
>

export const ReservedDBInstancesOfferingSchema = v.pipe(
  v.partial(
    v.object({
      ReservedDBInstancesOfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The offering identifier.')),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DB instance class for the reserved DB instance.')),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The duration of the offering in seconds.')),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The fixed price charged for this offering.')),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The hourly price charged for this offering.')),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The currency code for the reserved DB instance offering.')),
      ]),
      ProductDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The database engine used by the offering.')),
      ]),
      OfferingType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The offering type.')),
      ]),
      MultiAZ: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates if the offering applies to Multi-AZ deployments.'),
        ),
      ]),
      RecurringCharges: v.intersect([
        RecurringChargeListSchema,
        v.pipe(
          v.any(),
          v.description('The recurring price charged to run this reserved DB instance.'),
        ),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element in the <code>DescribeReservedDBInstancesOfferings</code> action.',
  ),
)

export type ReservedDBInstancesOfferingSchema = v.InferOutput<
  typeof ReservedDBInstancesOfferingSchema
>

export const ReservedDBInstancesOfferingListSchema = v.array(
  v.intersect([ReservedDBInstancesOfferingSchema, v.any()]),
)

export type ReservedDBInstancesOfferingListSchema = v.InferOutput<
  typeof ReservedDBInstancesOfferingListSchema
>

export const ReservedDBInstancesOfferingMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      ReservedDBInstancesOfferings: v.intersect([
        ReservedDBInstancesOfferingListSchema,
        v.pipe(v.any(), v.description('A list of reserved DB instance offerings.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeReservedDBInstancesOfferings</code> action.',
  ),
)

export type ReservedDBInstancesOfferingMessageSchema = v.InferOutput<
  typeof ReservedDBInstancesOfferingMessageSchema
>

export const ReservedDBInstancesOfferingNotFoundFaultSchema = v.any()

export type ReservedDBInstancesOfferingNotFoundFaultSchema = v.InferOutput<
  typeof ReservedDBInstancesOfferingNotFoundFaultSchema
>

export const SourceRegionSchema = v.pipe(
  v.partial(
    v.object({
      RegionName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the source Amazon Web Services Region.')),
      ]),
      Endpoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The endpoint for the source Amazon Web Services Region endpoint.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the source Amazon Web Services Region.')),
      ]),
      SupportsDBInstanceAutomatedBackupsReplication: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the source Amazon Web Services Region supports replicating automated backups to the current Amazon Web Services Region.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains an Amazon Web Services Region name as the result of a successful call to the <code>DescribeSourceRegions</code> action.',
  ),
)

export type SourceRegionSchema = v.InferOutput<typeof SourceRegionSchema>

export const SourceRegionListSchema = v.array(v.intersect([SourceRegionSchema, v.any()]))

export type SourceRegionListSchema = v.InferOutput<typeof SourceRegionListSchema>

export const SourceRegionMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      SourceRegions: v.intersect([
        SourceRegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>SourceRegion</code> instances that contains each source Amazon Web Services Region that the current Amazon Web Services Region can get a read replica or a DB snapshot from.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>DescribeSourceRegions</code> action.',
  ),
)

export type SourceRegionMessageSchema = v.InferOutput<typeof SourceRegionMessageSchema>

export const RangeSchema = v.pipe(
  v.partial(
    v.object({
      From: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The minimum value in the range.')),
      ]),
      To: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum value in the range.')),
      ]),
      Step: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The step value for the range. For example, if you have a range of 5,000 to 10,000, with a step value of 1,000, the valid values start at 5,000 and step up by 1,000. Even though 7,500 is within the range, it isn't a valid value for the range. The valid values are 5,000, 6,000, 7,000, 8,000...",
          ),
        ),
      ]),
    }),
  ),
  v.description('A range of integer values.'),
)

export type RangeSchema = v.InferOutput<typeof RangeSchema>

export const RangeListSchema = v.array(v.intersect([RangeSchema, v.any()]))

export type RangeListSchema = v.InferOutput<typeof RangeListSchema>

export const DoubleRangeSchema = v.pipe(
  v.partial(
    v.object({
      From: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The minimum value in the range.')),
      ]),
      To: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The maximum value in the range.')),
      ]),
    }),
  ),
  v.description('A range of double values.'),
)

export type DoubleRangeSchema = v.InferOutput<typeof DoubleRangeSchema>

export const DoubleRangeListSchema = v.array(v.intersect([DoubleRangeSchema, v.any()]))

export type DoubleRangeListSchema = v.InferOutput<typeof DoubleRangeListSchema>

export const ValidStorageOptionsSchema = v.pipe(
  v.partial(
    v.object({
      StorageType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The valid storage types for your DB instance. For example: gp2, gp3, io1.',
          ),
        ),
      ]),
      StorageSize: v.intersect([
        RangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The valid range of storage in gibibytes (GiB). For example, 100 to 16,384.',
          ),
        ),
      ]),
      ProvisionedIops: v.intersect([
        RangeListSchema,
        v.pipe(
          v.any(),
          v.description('The valid range of provisioned IOPS. For example, 1000-256,000.'),
        ),
      ]),
      IopsToStorageRatio: v.intersect([
        DoubleRangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The valid range of Provisioned IOPS to gibibytes of storage multiplier. For example, 3-10, which means that provisioned IOPS can be between 3 and 10 times storage.',
          ),
        ),
      ]),
      SupportsStorageAutoscaling: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether or not Amazon RDS can automatically scale storage for DB instances that use the new instance class.',
          ),
        ),
      ]),
      ProvisionedStorageThroughput: v.intersect([
        RangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The valid range of provisioned storage throughput. For example, 500-4,000 mebibytes per second (MiBps).',
          ),
        ),
      ]),
      StorageThroughputToIopsRatio: v.intersect([
        DoubleRangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The valid range of storage throughput to provisioned IOPS ratios. For example, 0-0.25.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <code>DescribeValidDBInstanceModifications</code> action.',
  ),
)

export type ValidStorageOptionsSchema = v.InferOutput<typeof ValidStorageOptionsSchema>

export const ValidStorageOptionsListSchema = v.array(
  v.intersect([ValidStorageOptionsSchema, v.any()]),
)

export type ValidStorageOptionsListSchema = v.InferOutput<typeof ValidStorageOptionsListSchema>

export const ValidDBInstanceModificationsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Storage: v.intersect([
        ValidStorageOptionsListSchema,
        v.pipe(v.any(), v.description('Valid storage options for your DB instance.')),
      ]),
      ValidProcessorFeatures: v.intersect([
        AvailableProcessorFeatureListSchema,
        v.pipe(v.any(), v.description('Valid processor features for your DB instance.')),
      ]),
    }),
  ),
  v.description(
    'Information about valid modifications that you can make to your DB instance. Contains the result of a successful call to the <code>DescribeValidDBInstanceModifications</code> action. You can use this information when you call <code>ModifyDBInstance</code>.',
  ),
)

export type ValidDBInstanceModificationsMessageSchema = v.InferOutput<
  typeof ValidDBInstanceModificationsMessageSchema
>

export const DescribeValidDBInstanceModificationsResultSchema = v.partial(
  v.object({ ValidDBInstanceModificationsMessage: ValidDBInstanceModificationsMessageSchema }),
)

export type DescribeValidDBInstanceModificationsResultSchema = v.InferOutput<
  typeof DescribeValidDBInstanceModificationsResultSchema
>

export const DownloadDBLogFilePortionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      LogFileData: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Entries from the specified log file.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token that can be used in a later <code>DownloadDBLogFilePortion</code> request.',
          ),
        ),
      ]),
      AdditionalDataPending: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Boolean value that if true, indicates there is more data to be downloaded.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This data type is used as a response element to <code>DownloadDBLogFilePortion</code>.',
  ),
)

export type DownloadDBLogFilePortionDetailsSchema = v.InferOutput<
  typeof DownloadDBLogFilePortionDetailsSchema
>

export const DBLogFileNotFoundFaultSchema = v.any()

export type DBLogFileNotFoundFaultSchema = v.InferOutput<typeof DBLogFileNotFoundFaultSchema>

export const FailoverDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type FailoverDBClusterResultSchema = v.InferOutput<typeof FailoverDBClusterResultSchema>

export const FailoverGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type FailoverGlobalClusterResultSchema = v.InferOutput<
  typeof FailoverGlobalClusterResultSchema
>

export const TagListMessageSchema = v.pipe(
  v.partial(
    v.object({
      TagList: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('List of tags returned by the <code>ListTagsForResource</code> operation.'),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type TagListMessageSchema = v.InferOutput<typeof TagListMessageSchema>

export const ModifyActivityStreamResponseSchema = v.partial(
  v.object({
    KmsKeyId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services KMS key identifier for encryption of messages in the database activity stream.',
        ),
      ),
    ]),
    KinesisStreamName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon Kinesis data stream to be used for the database activity stream.',
        ),
      ),
    ]),
    Status: v.intersect([
      ActivityStreamStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status of the modification to the database activity stream.'),
      ),
    ]),
    Mode: v.intersect([
      ActivityStreamModeSchema,
      v.pipe(v.any(), v.description('The mode of the database activity stream.')),
    ]),
    EngineNativeAuditFieldsIncluded: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether engine-native audit fields are included in the database activity stream.',
        ),
      ),
    ]),
    PolicyStatus: v.intersect([
      ActivityStreamPolicyStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the modification to the policy state of the database activity stream.',
        ),
      ),
    ]),
  }),
)

export type ModifyActivityStreamResponseSchema = v.InferOutput<
  typeof ModifyActivityStreamResponseSchema
>

export const ModifyCertificatesResultSchema = v.partial(
  v.object({ Certificate: CertificateSchema }),
)

export type ModifyCertificatesResultSchema = v.InferOutput<typeof ModifyCertificatesResultSchema>

export const DBClusterCapacityInfoSchema = v.partial(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user-supplied DB cluster identifier. This identifier is the unique key that identifies a DB cluster.',
        ),
      ),
    ]),
    PendingCapacity: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description('A value that specifies the capacity that the DB cluster scales to next.'),
      ),
    ]),
    CurrentCapacity: v.intersect([
      IntegerOptionalSchema,
      v.pipe(v.any(), v.description('The current capacity of the DB cluster.')),
    ]),
    SecondsBeforeTimeout: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds before a call to <code>ModifyCurrentDBClusterCapacity</code> times out.',
        ),
      ),
    ]),
    TimeoutAction: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The timeout action of a call to <code>ModifyCurrentDBClusterCapacity</code>, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.',
        ),
      ),
    ]),
  }),
)

export type DBClusterCapacityInfoSchema = v.InferOutput<typeof DBClusterCapacityInfoSchema>

export const InvalidDBClusterCapacityFaultSchema = v.any()

export type InvalidDBClusterCapacityFaultSchema = v.InferOutput<
  typeof InvalidDBClusterCapacityFaultSchema
>

export const ModifyDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type ModifyDBClusterResultSchema = v.InferOutput<typeof ModifyDBClusterResultSchema>

export const StorageTypeNotAvailableFaultSchema = v.any()

export type StorageTypeNotAvailableFaultSchema = v.InferOutput<
  typeof StorageTypeNotAvailableFaultSchema
>

export const DBClusterParameterGroupNameMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DBClusterParameterGroupNameMessageSchema = v.InferOutput<
  typeof DBClusterParameterGroupNameMessageSchema
>

export const ModifyDBClusterSnapshotAttributeResultSchema = v.partial(
  v.object({ DBClusterSnapshotAttributesResult: DBClusterSnapshotAttributesResultSchema }),
)

export type ModifyDBClusterSnapshotAttributeResultSchema = v.InferOutput<
  typeof ModifyDBClusterSnapshotAttributeResultSchema
>

export const SharedSnapshotQuotaExceededFaultSchema = v.any()

export type SharedSnapshotQuotaExceededFaultSchema = v.InferOutput<
  typeof SharedSnapshotQuotaExceededFaultSchema
>

export const ModifyDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type ModifyDBInstanceResultSchema = v.InferOutput<typeof ModifyDBInstanceResultSchema>

export const DBUpgradeDependencyFailureFaultSchema = v.any()

export type DBUpgradeDependencyFailureFaultSchema = v.InferOutput<
  typeof DBUpgradeDependencyFailureFaultSchema
>

export const DBParameterGroupNameMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB parameter group.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of a successful invocation of the <code>ModifyDBParameterGroup</code> or <code>ResetDBParameterGroup</code> action.',
  ),
)

export type DBParameterGroupNameMessageSchema = v.InferOutput<
  typeof DBParameterGroupNameMessageSchema
>

export const ModifyDBProxyResponseSchema = v.partial(
  v.object({
    DBProxy: v.intersect([
      DBProxySchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>DBProxy</code> object representing the new settings for the proxy.',
        ),
      ),
    ]),
  }),
)

export type ModifyDBProxyResponseSchema = v.InferOutput<typeof ModifyDBProxyResponseSchema>

export const ModifyDBProxyEndpointResponseSchema = v.partial(
  v.object({
    DBProxyEndpoint: v.intersect([
      DBProxyEndpointSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>DBProxyEndpoint</code> object representing the new settings for the DB proxy endpoint.',
        ),
      ),
    ]),
  }),
)

export type ModifyDBProxyEndpointResponseSchema = v.InferOutput<
  typeof ModifyDBProxyEndpointResponseSchema
>

export const ModifyDBProxyTargetGroupResponseSchema = v.partial(
  v.object({
    DBProxyTargetGroup: v.intersect([
      DBProxyTargetGroupSchema,
      v.pipe(v.any(), v.description('The settings of the modified <code>DBProxyTarget</code>.')),
    ]),
  }),
)

export type ModifyDBProxyTargetGroupResponseSchema = v.InferOutput<
  typeof ModifyDBProxyTargetGroupResponseSchema
>

export const ModifyDBSnapshotResultSchema = v.partial(v.object({ DBSnapshot: DBSnapshotSchema }))

export type ModifyDBSnapshotResultSchema = v.InferOutput<typeof ModifyDBSnapshotResultSchema>

export const ModifyDBSnapshotAttributeResultSchema = v.partial(
  v.object({ DBSnapshotAttributesResult: DBSnapshotAttributesResultSchema }),
)

export type ModifyDBSnapshotAttributeResultSchema = v.InferOutput<
  typeof ModifyDBSnapshotAttributeResultSchema
>

export const ModifyDBSubnetGroupResultSchema = v.partial(
  v.object({ DBSubnetGroup: DBSubnetGroupSchema }),
)

export type ModifyDBSubnetGroupResultSchema = v.InferOutput<typeof ModifyDBSubnetGroupResultSchema>

export const SubnetAlreadyInUseSchema = v.any()

export type SubnetAlreadyInUseSchema = v.InferOutput<typeof SubnetAlreadyInUseSchema>

export const ModifyEventSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type ModifyEventSubscriptionResultSchema = v.InferOutput<
  typeof ModifyEventSubscriptionResultSchema
>

export const ModifyGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type ModifyGlobalClusterResultSchema = v.InferOutput<typeof ModifyGlobalClusterResultSchema>

export const ModifyOptionGroupResultSchema = v.partial(v.object({ OptionGroup: OptionGroupSchema }))

export type ModifyOptionGroupResultSchema = v.InferOutput<typeof ModifyOptionGroupResultSchema>

export const DBSecurityGroupNameListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type DBSecurityGroupNameListSchema = v.InferOutput<typeof DBSecurityGroupNameListSchema>

export const VpcSecurityGroupIdListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type VpcSecurityGroupIdListSchema = v.InferOutput<typeof VpcSecurityGroupIdListSchema>

export const OptionSettingsListSchema = v.array(v.intersect([OptionSettingSchema, v.any()]))

export type OptionSettingsListSchema = v.InferOutput<typeof OptionSettingsListSchema>

export const OptionConfigurationSchema = v.pipe(
  v.object({
    OptionName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The configuration of options to include in a group.')),
    ]),
    Port: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The optional port for the option.')),
      ]),
    ),
    OptionVersion: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The version for the option.'))]),
    ),
    DBSecurityGroupMemberships: v.optional(
      v.intersect([
        DBSecurityGroupNameListSchema,
        v.pipe(
          v.any(),
          v.description('A list of DBSecurityGroupMembership name strings used for this option.'),
        ),
      ]),
    ),
    VpcSecurityGroupMemberships: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of VpcSecurityGroupMembership name strings used for this option.'),
        ),
      ]),
    ),
    OptionSettings: v.optional(
      v.intersect([
        OptionSettingsListSchema,
        v.pipe(v.any(), v.description('The option settings to include in an option group.')),
      ]),
    ),
  }),
  v.description('A list of all available options'),
)

export type OptionConfigurationSchema = v.InferOutput<typeof OptionConfigurationSchema>

export const PromoteReadReplicaResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type PromoteReadReplicaResultSchema = v.InferOutput<typeof PromoteReadReplicaResultSchema>

export const PromoteReadReplicaDBClusterResultSchema = v.partial(
  v.object({ DBCluster: DBClusterSchema }),
)

export type PromoteReadReplicaDBClusterResultSchema = v.InferOutput<
  typeof PromoteReadReplicaDBClusterResultSchema
>

export const PurchaseReservedDBInstancesOfferingResultSchema = v.partial(
  v.object({ ReservedDBInstance: ReservedDBInstanceSchema }),
)

export type PurchaseReservedDBInstancesOfferingResultSchema = v.InferOutput<
  typeof PurchaseReservedDBInstancesOfferingResultSchema
>

export const ReservedDBInstanceAlreadyExistsFaultSchema = v.any()

export type ReservedDBInstanceAlreadyExistsFaultSchema = v.InferOutput<
  typeof ReservedDBInstanceAlreadyExistsFaultSchema
>

export const ReservedDBInstanceQuotaExceededFaultSchema = v.any()

export type ReservedDBInstanceQuotaExceededFaultSchema = v.InferOutput<
  typeof ReservedDBInstanceQuotaExceededFaultSchema
>

export const RebootDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type RebootDBClusterResultSchema = v.InferOutput<typeof RebootDBClusterResultSchema>

export const RebootDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type RebootDBInstanceResultSchema = v.InferOutput<typeof RebootDBInstanceResultSchema>

export const RegisterDBProxyTargetsResponseSchema = v.partial(
  v.object({
    DBProxyTargets: v.intersect([
      TargetListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more <code>DBProxyTarget</code> objects that are created when you register targets with a target group.',
        ),
      ),
    ]),
  }),
)

export type RegisterDBProxyTargetsResponseSchema = v.InferOutput<
  typeof RegisterDBProxyTargetsResponseSchema
>

export const DBProxyTargetAlreadyRegisteredFaultSchema = v.any()

export type DBProxyTargetAlreadyRegisteredFaultSchema = v.InferOutput<
  typeof DBProxyTargetAlreadyRegisteredFaultSchema
>

export const InsufficientAvailableIPsInSubnetFaultSchema = v.any()

export type InsufficientAvailableIPsInSubnetFaultSchema = v.InferOutput<
  typeof InsufficientAvailableIPsInSubnetFaultSchema
>

export const RemoveFromGlobalClusterResultSchema = v.partial(
  v.object({ GlobalCluster: GlobalClusterSchema }),
)

export type RemoveFromGlobalClusterResultSchema = v.InferOutput<
  typeof RemoveFromGlobalClusterResultSchema
>

export const DBClusterRoleNotFoundFaultSchema = v.any()

export type DBClusterRoleNotFoundFaultSchema = v.InferOutput<
  typeof DBClusterRoleNotFoundFaultSchema
>

export const DBInstanceRoleNotFoundFaultSchema = v.any()

export type DBInstanceRoleNotFoundFaultSchema = v.InferOutput<
  typeof DBInstanceRoleNotFoundFaultSchema
>

export const RemoveSourceIdentifierFromSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type RemoveSourceIdentifierFromSubscriptionResultSchema = v.InferOutput<
  typeof RemoveSourceIdentifierFromSubscriptionResultSchema
>

export const RestoreDBClusterFromS3ResultSchema = v.partial(
  v.object({ DBCluster: DBClusterSchema }),
)

export type RestoreDBClusterFromS3ResultSchema = v.InferOutput<
  typeof RestoreDBClusterFromS3ResultSchema
>

export const InvalidS3BucketFaultSchema = v.any()

export type InvalidS3BucketFaultSchema = v.InferOutput<typeof InvalidS3BucketFaultSchema>

export const RestoreDBClusterFromSnapshotResultSchema = v.partial(
  v.object({ DBCluster: DBClusterSchema }),
)

export type RestoreDBClusterFromSnapshotResultSchema = v.InferOutput<
  typeof RestoreDBClusterFromSnapshotResultSchema
>

export const InsufficientDBClusterCapacityFaultSchema = v.any()

export type InsufficientDBClusterCapacityFaultSchema = v.InferOutput<
  typeof InsufficientDBClusterCapacityFaultSchema
>

export const InvalidRestoreFaultSchema = v.any()

export type InvalidRestoreFaultSchema = v.InferOutput<typeof InvalidRestoreFaultSchema>

export const RestoreDBClusterToPointInTimeResultSchema = v.partial(
  v.object({ DBCluster: DBClusterSchema }),
)

export type RestoreDBClusterToPointInTimeResultSchema = v.InferOutput<
  typeof RestoreDBClusterToPointInTimeResultSchema
>

export const RestoreDBInstanceFromDBSnapshotResultSchema = v.partial(
  v.object({ DBInstance: DBInstanceSchema }),
)

export type RestoreDBInstanceFromDBSnapshotResultSchema = v.InferOutput<
  typeof RestoreDBInstanceFromDBSnapshotResultSchema
>

export const RestoreDBInstanceFromS3ResultSchema = v.partial(
  v.object({ DBInstance: DBInstanceSchema }),
)

export type RestoreDBInstanceFromS3ResultSchema = v.InferOutput<
  typeof RestoreDBInstanceFromS3ResultSchema
>

export const RestoreDBInstanceToPointInTimeResultSchema = v.partial(
  v.object({ DBInstance: DBInstanceSchema }),
)

export type RestoreDBInstanceToPointInTimeResultSchema = v.InferOutput<
  typeof RestoreDBInstanceToPointInTimeResultSchema
>

export const PointInTimeRestoreNotEnabledFaultSchema = v.any()

export type PointInTimeRestoreNotEnabledFaultSchema = v.InferOutput<
  typeof PointInTimeRestoreNotEnabledFaultSchema
>

export const RevokeDBSecurityGroupIngressResultSchema = v.partial(
  v.object({ DBSecurityGroup: DBSecurityGroupSchema }),
)

export type RevokeDBSecurityGroupIngressResultSchema = v.InferOutput<
  typeof RevokeDBSecurityGroupIngressResultSchema
>

export const StartActivityStreamResponseSchema = v.partial(
  v.object({
    KmsKeyId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services KMS key identifier for encryption of messages in the database activity stream.',
        ),
      ),
    ]),
    KinesisStreamName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon Kinesis data stream to be used for the database activity stream.',
        ),
      ),
    ]),
    Status: v.intersect([
      ActivityStreamStatusSchema,
      v.pipe(v.any(), v.description('The status of the database activity stream.')),
    ]),
    Mode: v.intersect([
      ActivityStreamModeSchema,
      v.pipe(v.any(), v.description('The mode of the database activity stream.')),
    ]),
    ApplyImmediately: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether or not the database activity stream will start as soon as possible, regardless of the maintenance window for the database.',
        ),
      ),
    ]),
    EngineNativeAuditFieldsIncluded: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether engine-native audit fields are included in the database activity stream.',
        ),
      ),
    ]),
  }),
)

export type StartActivityStreamResponseSchema = v.InferOutput<
  typeof StartActivityStreamResponseSchema
>

export const StartDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type StartDBClusterResultSchema = v.InferOutput<typeof StartDBClusterResultSchema>

export const StartDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type StartDBInstanceResultSchema = v.InferOutput<typeof StartDBInstanceResultSchema>

export const StartDBInstanceAutomatedBackupsReplicationResultSchema = v.partial(
  v.object({ DBInstanceAutomatedBackup: DBInstanceAutomatedBackupSchema }),
)

export type StartDBInstanceAutomatedBackupsReplicationResultSchema = v.InferOutput<
  typeof StartDBInstanceAutomatedBackupsReplicationResultSchema
>

export const ExportTaskAlreadyExistsFaultSchema = v.any()

export type ExportTaskAlreadyExistsFaultSchema = v.InferOutput<
  typeof ExportTaskAlreadyExistsFaultSchema
>

export const IamRoleNotFoundFaultSchema = v.any()

export type IamRoleNotFoundFaultSchema = v.InferOutput<typeof IamRoleNotFoundFaultSchema>

export const IamRoleMissingPermissionsFaultSchema = v.any()

export type IamRoleMissingPermissionsFaultSchema = v.InferOutput<
  typeof IamRoleMissingPermissionsFaultSchema
>

export const InvalidExportOnlyFaultSchema = v.any()

export type InvalidExportOnlyFaultSchema = v.InferOutput<typeof InvalidExportOnlyFaultSchema>

export const InvalidExportSourceStateFaultSchema = v.any()

export type InvalidExportSourceStateFaultSchema = v.InferOutput<
  typeof InvalidExportSourceStateFaultSchema
>

export const StopActivityStreamResponseSchema = v.partial(
  v.object({
    KmsKeyId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services KMS key identifier used for encrypting messages in the database activity stream.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>',
        ),
      ),
    ]),
    KinesisStreamName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon Kinesis data stream used for the database activity stream.',
        ),
      ),
    ]),
    Status: v.intersect([
      ActivityStreamStatusSchema,
      v.pipe(v.any(), v.description('The status of the database activity stream.')),
    ]),
  }),
)

export type StopActivityStreamResponseSchema = v.InferOutput<
  typeof StopActivityStreamResponseSchema
>

export const StopDBClusterResultSchema = v.partial(v.object({ DBCluster: DBClusterSchema }))

export type StopDBClusterResultSchema = v.InferOutput<typeof StopDBClusterResultSchema>

export const StopDBInstanceResultSchema = v.partial(v.object({ DBInstance: DBInstanceSchema }))

export type StopDBInstanceResultSchema = v.InferOutput<typeof StopDBInstanceResultSchema>

export const StopDBInstanceAutomatedBackupsReplicationResultSchema = v.partial(
  v.object({ DBInstanceAutomatedBackup: DBInstanceAutomatedBackupSchema }),
)

export type StopDBInstanceAutomatedBackupsReplicationResultSchema = v.InferOutput<
  typeof StopDBInstanceAutomatedBackupsReplicationResultSchema
>

export const SwitchoverBlueGreenDeploymentResponseSchema = v.partial(
  v.object({ BlueGreenDeployment: BlueGreenDeploymentSchema }),
)

export type SwitchoverBlueGreenDeploymentResponseSchema = v.InferOutput<
  typeof SwitchoverBlueGreenDeploymentResponseSchema
>

export const SwitchoverReadReplicaResultSchema = v.partial(
  v.object({ DBInstance: DBInstanceSchema }),
)

export type SwitchoverReadReplicaResultSchema = v.InferOutput<
  typeof SwitchoverReadReplicaResultSchema
>

export const AddRoleToDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB cluster to associate the IAM role with.')),
  ]),
  RoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to associate with the Aurora DB cluster, for example <code>arn:aws:iam::123456789012:role/AuroraAccessRole</code>.',
      ),
    ),
  ]),
  FeatureName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the feature for the DB cluster that the IAM role is to be associated with. For information about supported feature names, see <a>DBEngineVersion</a>.',
        ),
      ),
    ]),
  ),
})

export type AddRoleToDBClusterMessageSchema = v.InferOutput<typeof AddRoleToDBClusterMessageSchema>

export const AddRoleToDBInstanceMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB instance to associate the IAM role with.')),
  ]),
  RoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to associate with the DB instance, for example <code>arn:aws:iam::123456789012:role/AccessRole</code>.',
      ),
    ),
  ]),
  FeatureName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the feature for the DB instance that the IAM role is to be associated with. For information about supported feature names, see <a>DBEngineVersion</a>.',
      ),
    ),
  ]),
})

export type AddRoleToDBInstanceMessageSchema = v.InferOutput<
  typeof AddRoleToDBInstanceMessageSchema
>

export const AddSourceIdentifierToSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the RDS event notification subscription you want to add a source identifier to.',
        ),
      ),
    ]),
    SourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the event source to be added.</p> <p>Constraints:</p> <ul> <li> <p>If the source type is a DB instance, a <code>DBInstanceIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster, a <code>DBClusterIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster snapshot, a <code>DBClusterSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is an RDS Proxy, a <code>DBProxyName</code> value must be supplied.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type AddSourceIdentifierToSubscriptionMessageSchema = v.InferOutput<
  typeof AddSourceIdentifierToSubscriptionMessageSchema
>

export const AddTagsToResourceMessageSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon RDS resource that the tags are added to. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an RDS Amazon Resource Name (ARN)</a>.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the Amazon RDS resource.')),
    ]),
  }),
  v.description('<p/>'),
)

export type AddTagsToResourceMessageSchema = v.InferOutput<typeof AddTagsToResourceMessageSchema>

export const ApplyPendingMaintenanceActionMessageSchema = v.pipe(
  v.object({
    ResourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The RDS Amazon Resource Name (ARN) of the resource that the pending maintenance action applies to. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an RDS Amazon Resource Name (ARN)</a>.',
        ),
      ),
    ]),
    ApplyAction: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The pending maintenance action to apply to this resource.</p> <p>Valid values: <code>system-update</code>, <code>db-upgrade</code>, <code>hardware-maintenance</code>, <code>ca-certificate-rotation</code> </p>',
        ),
      ),
    ]),
    OptInType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A value that specifies the type of opt-in request, or undoes an opt-in request. An opt-in request of type <code>immediate</code> can't be undone.</p> <p>Valid values:</p> <ul> <li> <p> <code>immediate</code> - Apply the maintenance action immediately.</p> </li> <li> <p> <code>next-maintenance</code> - Apply the maintenance action during the next maintenance window for the resource.</p> </li> <li> <p> <code>undo-opt-in</code> - Cancel any existing <code>next-maintenance</code> opt-in requests.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type ApplyPendingMaintenanceActionMessageSchema = v.InferOutput<
  typeof ApplyPendingMaintenanceActionMessageSchema
>

export const AuditPolicyStateSchema = v.picklist(['locked', 'unlocked'])

export type AuditPolicyStateSchema = v.InferOutput<typeof AuditPolicyStateSchema>

export const AuthorizeDBSecurityGroupIngressMessageSchema = v.pipe(
  v.object({
    DBSecurityGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the DB security group to add authorization to.')),
    ]),
    CIDRIP: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The IP range to authorize.'))]),
    ),
    EC2SecurityGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the EC2 security group to authorize. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, <code>EC2SecurityGroupOwnerId</code> and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.',
          ),
        ),
      ]),
    ),
    EC2SecurityGroupId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Id of the EC2 security group to authorize. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, <code>EC2SecurityGroupOwnerId</code> and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.',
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
            "Amazon Web Services account number of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> parameter. The Amazon Web Services access key ID isn't an acceptable value. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, <code>EC2SecurityGroupOwnerId</code> and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type AuthorizeDBSecurityGroupIngressMessageSchema = v.InferOutput<
  typeof AuthorizeDBSecurityGroupIngressMessageSchema
>

export const AwsBackupRecoveryPointArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
  ),
  v.minCodePoints(43),
  v.maxCodePoints(350),
)

export type AwsBackupRecoveryPointArnSchema = v.InferOutput<typeof AwsBackupRecoveryPointArnSchema>

export const BacktrackDBClusterMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The DB cluster identifier of the DB cluster to be backtracked. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        ),
      ),
    ]),
    BacktrackTo: v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The timestamp of the time to backtrack the DB cluster to, specified in ISO 8601 format. For more information about ISO 8601, see the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <note> <p>If the specified time isn\'t a consistent time for the DB cluster, Aurora automatically chooses the nearest possible consistent time for the DB cluster.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must contain a valid ISO 8601 timestamp.</p> </li> <li> <p>Can\'t contain a timestamp set in the future.</p> </li> </ul> <p>Example: <code>2017-07-08T18:00Z</code> </p>',
        ),
      ),
    ]),
    Force: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to force the DB cluster to backtrack when binary logging is enabled. Otherwise, an error occurs when binary logging is enabled.',
          ),
        ),
      ]),
    ),
    UseEarliestTimeOnPointInTimeUnavailable: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to backtrack the DB cluster to the earliest possible backtrack time when <i>BacktrackTo</i> is set to a timestamp earlier than the earliest backtrack time. When this parameter is disabled and <i>BacktrackTo</i> is set to a timestamp earlier than the earliest backtrack time, an error occurs.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type BacktrackDBClusterMessageSchema = v.InferOutput<typeof BacktrackDBClusterMessageSchema>

export const BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type BucketNameSchema = v.InferOutput<typeof BucketNameSchema>

export const CancelExportTaskMessageSchema = v.object({
  ExportTaskIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the snapshot or cluster export task to cancel.'),
    ),
  ]),
})

export type CancelExportTaskMessageSchema = v.InferOutput<typeof CancelExportTaskMessageSchema>

export const CloudwatchLogsExportConfigurationSchema = v.pipe(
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
    '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type CloudwatchLogsExportConfigurationSchema = v.InferOutput<
  typeof CloudwatchLogsExportConfigurationSchema
>

export const ConnectionPoolConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      MaxConnectionsPercent: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum size of the connection pool for each target in a target group. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group.</p> <p>If you specify <code>MaxIdleConnectionsPercent</code>, then you must also include a value for this parameter.</p> <p>Default: 10 for RDS for Microsoft SQL Server, and 100 for all other engines</p> <p>Constraints: Must be between 1 and 100.</p>',
          ),
        ),
      ]),
      MaxIdleConnectionsPercent: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Controls how actively the proxy closes idle database connections in the connection pool. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group. With a high value, the proxy leaves a high percentage of idle database connections open. A low value causes the proxy to close more idle connections and return them to the database.</p> <p>If you specify this parameter, then you must also include a value for <code>MaxConnectionsPercent</code>.</p> <p>Default: The default value is half of the value of <code>MaxConnectionsPercent</code>. For example, if <code>MaxConnectionsPercent</code> is 80, then the default value of <code>MaxIdleConnectionsPercent</code> is 40. If the value of <code>MaxConnectionsPercent</code> isn't specified, then for SQL Server, <code>MaxIdleConnectionsPercent</code> is 5, and for all other engines, the default is 50.</p> <p>Constraints: Must be between 0 and the value of <code>MaxConnectionsPercent</code>.</p>",
          ),
        ),
      ]),
      ConnectionBorrowTimeout: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of seconds for a proxy to wait for a connection to become available in the connection pool. Only applies when the proxy has opened its maximum number of connections and all connections are busy with client sessions.</p> <p>Default: 120</p> <p>Constraints: between 1 and 3600, or 0 representing unlimited</p>',
          ),
        ),
      ]),
      SessionPinningFilters: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Each item in the list represents a class of SQL operations that normally cause all later statements in a session using a proxy to be pinned to the same underlying database connection. Including an item in the list exempts that class of SQL operations from the pinning behavior.</p> <p>Default: no session pinning filters</p>',
          ),
        ),
      ]),
      InitQuery: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more SQL statements for the proxy to run when opening each new database connection. Typically used with <code>SET</code> statements to make sure that each connection has identical settings such as time zone and character set. For multiple statements, use semicolons as the separator. You can also include multiple variables in a single <code>SET</code> statement, such as <code>SET x=1, y=2</code>.</p> <p>Default: no initialization query</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTargetGroup</code>.',
  ),
)

export type ConnectionPoolConfigurationSchema = v.InferOutput<
  typeof ConnectionPoolConfigurationSchema
>

export const CopyDBClusterParameterGroupMessageSchema = v.object({
  SourceDBClusterParameterGroupIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier or Amazon Resource Name (ARN) for the source DB cluster parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an ARN for Amazon RDS</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB cluster parameter group.</p> </li> </ul>',
      ),
    ),
  ]),
  TargetDBClusterParameterGroupIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The identifier for the copied DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-cluster-param-group1</code> </p>",
      ),
    ),
  ]),
  TargetDBClusterParameterGroupDescription: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('A description for the copied DB cluster parameter group.')),
  ]),
  Tags: v.optional(TagListSchema),
})

export type CopyDBClusterParameterGroupMessageSchema = v.InferOutput<
  typeof CopyDBClusterParameterGroupMessageSchema
>

export const CopyDBClusterSnapshotMessageSchema = v.pipe(
  v.object({
    SourceDBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the DB cluster snapshot to copy. This parameter isn\'t case-sensitive.</p> <p>You can\'t copy an encrypted, shared DB cluster snapshot from one Amazon Web Services Region to another.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the "available" state.</p> </li> <li> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid DB snapshot identifier.</p> </li> <li> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid DB cluster snapshot ARN. For more information, go to <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_CopySnapshot.html#USER_CopySnapshot.AcrossRegions"> Copying Snapshots Across Amazon Web Services Regions</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot1</code> </p>',
        ),
      ),
    ]),
    TargetDBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier of the new DB cluster snapshot to create from the source DB cluster snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster-snapshot2</code> </p>",
        ),
      ),
    ]),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier for an encrypted DB cluster snapshot. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the Amazon Web Services KMS key.</p> <p>If you copy an encrypted DB cluster snapshot from your Amazon Web Services account, you can specify a value for <code>KmsKeyId</code> to encrypt the copy with a new KMS key. If you don't specify a value for <code>KmsKeyId</code>, then the copy of the DB cluster snapshot is encrypted with the same KMS key as the source DB cluster snapshot.</p> <p>If you copy an encrypted DB cluster snapshot that is shared from another Amazon Web Services account, then you must specify a value for <code>KmsKeyId</code>.</p> <p>To copy an encrypted DB cluster snapshot to another Amazon Web Services Region, you must set <code>KmsKeyId</code> to the Amazon Web Services KMS key identifier you want to use to encrypt the copy of the DB cluster snapshot in the destination Amazon Web Services Region. KMS keys are specific to the Amazon Web Services Region that they are created in, and you can't use KMS keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>If you copy an unencrypted DB cluster snapshot and specify a value for the <code>KmsKeyId</code> parameter, an error is returned.</p>",
          ),
        ),
      ]),
    ),
    PreSignedUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When you are copying a DB cluster snapshot from one Amazon Web Services GovCloud (US) Region to another, the URL that contains a Signature Version 4 signed request for the <code>CopyDBClusterSnapshot</code> API operation in the Amazon Web Services Region that contains the source DB cluster snapshot to copy. Use the <code>PreSignedUrl</code> parameter when copying an encrypted DB cluster snapshot from another Amazon Web Services Region. Don\'t specify <code>PreSignedUrl</code> when copying an encrypted DB cluster snapshot in the same Amazon Web Services Region.</p> <p>This setting applies only to Amazon Web Services GovCloud (US) Regions. It\'s ignored in other Amazon Web Services Regions.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API operation that can run in the source Amazon Web Services Region that contains the encrypted DB cluster snapshot to copy. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>KmsKeyId</code> - The KMS key identifier for the KMS key to use to encrypt the copy of the DB cluster snapshot in the destination Amazon Web Services Region. This is the same identifier for both the <code>CopyDBClusterSnapshot</code> operation that is called in the destination Amazon Web Services Region, and the operation contained in the presigned URL.</p> </li> <li> <p> <code>DestinationRegion</code> - The name of the Amazon Web Services Region that the DB cluster snapshot is to be created in.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The DB cluster snapshot identifier for the encrypted DB cluster snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted DB cluster snapshot from the us-west-2 Amazon Web Services Region, then your <code>SourceDBClusterSnapshotIdentifier</code> looks like the following example: <code>arn:aws:rds:us-west-2:123456789012:cluster-snapshot:aurora-cluster1-snapshot-20161115</code>.</p> </li> </ul> <p>To learn how to generate a Signature Version 4 signed request, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html"> Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html"> Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> </note><note><p>If you supply a value for this operation\'s <code>SourceRegion</code> parameter, a pre-signed URL will be calculated on your behalf.</p></note>',
          ),
        ),
      ]),
    ),
    CopyTags: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to copy all tags from the source DB cluster snapshot to the target DB cluster snapshot. By default, tags are not copied.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
    SourceRegion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the region that contains the snapshot to be copied.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CopyDBClusterSnapshotMessageSchema = v.InferOutput<
  typeof CopyDBClusterSnapshotMessageSchema
>

export const CopyDBParameterGroupMessageSchema = v.pipe(
  v.object({
    SourceDBParameterGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier or ARN for the source DB parameter group. For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an ARN for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid DB parameter group.</p> </li> </ul>',
        ),
      ),
    ]),
    TargetDBParameterGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier for the copied DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-db-parameter-group</code> </p>",
        ),
      ),
    ]),
    TargetDBParameterGroupDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description for the copied DB parameter group.')),
    ]),
    Tags: v.optional(TagListSchema),
  }),
  v.description('<p/>'),
)

export type CopyDBParameterGroupMessageSchema = v.InferOutput<
  typeof CopyDBParameterGroupMessageSchema
>

export const CopyDBSnapshotMessageSchema = v.pipe(
  v.object({
    SourceDBSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier for the source DB snapshot.</p> <p>If the source snapshot is in the same Amazon Web Services Region as the copy, specify a valid DB snapshot identifier. For example, you might specify <code>rds:mysql-instance1-snapshot-20130805</code>.</p> <p>If the source snapshot is in a different Amazon Web Services Region than the copy, specify a valid DB snapshot ARN. For example, you might specify <code>arn:aws:rds:us-west-2:123456789012:snapshot:mysql-instance1-snapshot-20130805</code>.</p> <p>If you are copying from a shared manual DB snapshot, this parameter must be the Amazon Resource Name (ARN) of the shared DB snapshot.</p> <p>If you are copying an encrypted snapshot this parameter must be in the ARN format for the source Amazon Web Services Region.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid system snapshot in the "available" state.</p> </li> </ul> <p>Example: <code>rds:mydb-2012-04-02-00-01</code> </p> <p>Example: <code>arn:aws:rds:us-west-2:123456789012:snapshot:mysql-instance1-snapshot-20130805</code> </p>',
        ),
      ),
    ]),
    TargetDBSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier for the copy of the snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-db-snapshot</code> </p>",
        ),
      ),
    ]),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier for an encrypted DB snapshot. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you copy an encrypted DB snapshot from your Amazon Web Services account, you can specify a value for this parameter to encrypt the copy with a new KMS key. If you don't specify a value for this parameter, then the copy of the DB snapshot is encrypted with the same Amazon Web Services KMS key as the source DB snapshot.</p> <p>If you copy an encrypted DB snapshot that is shared from another Amazon Web Services account, then you must specify a value for this parameter.</p> <p>If you specify this parameter when you copy an unencrypted snapshot, the copy is encrypted.</p> <p>If you copy an encrypted snapshot to a different Amazon Web Services Region, then you must specify an Amazon Web Services KMS key identifier for the destination Amazon Web Services Region. KMS keys are specific to the Amazon Web Services Region that they are created in, and you can't use KMS keys from one Amazon Web Services Region in another Amazon Web Services Region.</p>",
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
    CopyTags: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value that indicates whether to copy all tags from the source DB snapshot to the target DB snapshot. By default, tags aren't copied.",
          ),
        ),
      ]),
    ),
    PreSignedUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When you are copying a snapshot from one Amazon Web Services GovCloud (US) Region to another, the URL that contains a Signature Version 4 signed request for the <code>CopyDBSnapshot</code> API operation in the source Amazon Web Services Region that contains the source DB snapshot to copy.</p> <p>This setting applies only to Amazon Web Services GovCloud (US) Regions. It\'s ignored in other Amazon Web Services Regions.</p> <p>You must specify this parameter when you copy an encrypted DB snapshot from another Amazon Web Services Region by using the Amazon RDS API. Don\'t specify <code>PreSignedUrl</code> when you are copying an encrypted DB snapshot in the same Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CopyDBClusterSnapshot</code> API operation that can run in the source Amazon Web Services Region that contains the encrypted DB cluster snapshot to copy. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>DestinationRegion</code> - The Amazon Web Services Region that the encrypted DB snapshot is copied to. This Amazon Web Services Region is the same one where the <code>CopyDBSnapshot</code> operation is called that contains this presigned URL.</p> <p>For example, if you copy an encrypted DB snapshot from the us-west-2 Amazon Web Services Region to the us-east-1 Amazon Web Services Region, then you call the <code>CopyDBSnapshot</code> operation in the us-east-1 Amazon Web Services Region and provide a presigned URL that contains a call to the <code>CopyDBSnapshot</code> operation in the us-west-2 Amazon Web Services Region. For this example, the <code>DestinationRegion</code> in the presigned URL must be set to the us-east-1 Amazon Web Services Region.</p> </li> <li> <p> <code>KmsKeyId</code> - The KMS key identifier for the KMS key to use to encrypt the copy of the DB snapshot in the destination Amazon Web Services Region. This is the same identifier for both the <code>CopyDBSnapshot</code> operation that is called in the destination Amazon Web Services Region, and the operation contained in the presigned URL.</p> </li> <li> <p> <code>SourceDBSnapshotIdentifier</code> - The DB snapshot identifier for the encrypted snapshot to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted DB snapshot from the us-west-2 Amazon Web Services Region, then your <code>SourceDBSnapshotIdentifier</code> looks like the following example: <code>arn:aws:rds:us-west-2:123456789012:snapshot:mysql-instance1-snapshot-20161115</code>.</p> </li> </ul> <p>To learn how to generate a Signature Version 4 signed request, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html">Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> </note><note><p>If you supply a value for this operation\'s <code>SourceRegion</code> parameter, a pre-signed URL will be calculated on your behalf.</p></note>',
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of an option group to associate with the copy of the snapshot.</p> <p>Specify this option if you are copying a snapshot from one Amazon Web Services Region to another, and your DB instance uses a nondefault option group. If your source DB instance uses Transparent Data Encryption for Oracle or Microsoft SQL Server, you must specify this option when copying across Amazon Web Services Regions. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html#USER_CopySnapshot.Options">Option group considerations</a> in the <i>Amazon RDS User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    TargetCustomAvailabilityZone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The external custom Availability Zone (CAZ) identifier for the target CAZ.</p> <p>Example: <code>rds-caz-aiqhTgQv</code>.</p>',
          ),
        ),
      ]),
    ),
    CopyOptionGroup: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to copy the DB option group associated with the source DB snapshot to the target Amazon Web Services account and associate with the target DB snapshot. The associated option group can be copied only with cross-account snapshot copy calls.',
          ),
        ),
      ]),
    ),
    SourceRegion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the region that contains the snapshot to be copied.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CopyDBSnapshotMessageSchema = v.InferOutput<typeof CopyDBSnapshotMessageSchema>

export const CopyOptionGroupMessageSchema = v.pipe(
  v.object({
    SourceOptionGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier for the source option group.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid option group.</p> </li> </ul>',
        ),
      ),
    ]),
    TargetOptionGroupIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier for the copied option group.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-option-group</code> </p>",
        ),
      ),
    ]),
    TargetOptionGroupDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the copied option group.')),
    ]),
    Tags: v.optional(TagListSchema),
  }),
  v.description('<p/>'),
)

export type CopyOptionGroupMessageSchema = v.InferOutput<typeof CopyOptionGroupMessageSchema>

export const TargetEngineVersionSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z-_.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type TargetEngineVersionSchema = v.InferOutput<typeof TargetEngineVersionSchema>

export const TargetDBParameterGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type TargetDBParameterGroupNameSchema = v.InferOutput<
  typeof TargetDBParameterGroupNameSchema
>

export const TargetDBClusterParameterGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type TargetDBClusterParameterGroupNameSchema = v.InferOutput<
  typeof TargetDBClusterParameterGroupNameSchema
>

export const CreateBlueGreenDeploymentRequestSchema = v.object({
  BlueGreenDeploymentName: v.intersect([
    BlueGreenDeploymentNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the blue/green deployment.</p> <p>Constraints:</p> <ul> <li> <p>Can't be the same as an existing blue/green deployment name in the same account and Amazon Web Services Region.</p> </li> </ul>",
      ),
    ),
  ]),
  Source: v.intersect([
    DatabaseArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) of the source production database.</p> <p>Specify the database that you want to clone. The blue/green deployment creates this database in the green environment. You can make updates to the database in the green environment, such as an engine version upgrade. When you are ready, you can switch the database in the green environment to be the production database.</p>',
      ),
    ),
  ]),
  TargetEngineVersion: v.optional(
    v.intersect([
      TargetEngineVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The engine version of the database in the green environment.</p> <p>Specify the engine version to upgrade to in the green environment.</p>',
        ),
      ),
    ]),
  ),
  TargetDBParameterGroupName: v.optional(
    v.intersect([
      TargetDBParameterGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB parameter group associated with the DB instance in the green environment.</p> <p>To test parameter changes, specify a DB parameter group that is different from the one associated with the source DB instance.</p>',
        ),
      ),
    ]),
  ),
  TargetDBClusterParameterGroupName: v.optional(
    v.intersect([
      TargetDBClusterParameterGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB cluster parameter group associated with the Aurora DB cluster in the green environment.</p> <p>To test parameter changes, specify a DB cluster parameter group that is different from the one associated with the source DB cluster.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags to assign to the blue/green deployment.')),
    ]),
  ),
})

export type CreateBlueGreenDeploymentRequestSchema = v.InferOutput<
  typeof CreateBlueGreenDeploymentRequestSchema
>

export const CustomEngineNameSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9-]{1,35}$/),
  v.minCodePoints(1),
  v.maxCodePoints(35),
)

export type CustomEngineNameSchema = v.InferOutput<typeof CustomEngineNameSchema>

export const CustomEngineVersionSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9_.-]{1,60}$/),
  v.minCodePoints(1),
  v.maxCodePoints(60),
)

export type CustomEngineVersionSchema = v.InferOutput<typeof CustomEngineVersionSchema>

export const String255Schema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type String255Schema = v.InferOutput<typeof String255Schema>

export const KmsKeyIdOrArnSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_:\-\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type KmsKeyIdOrArnSchema = v.InferOutput<typeof KmsKeyIdOrArnSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1000),
)

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const CreateCustomDBEngineVersionMessageSchema = v.object({
  Engine: v.intersect([
    CustomEngineNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The database engine to use for your custom engine version (CEV). The only supported value is <code>custom-oracle-ee</code>.',
      ),
    ),
  ]),
  EngineVersion: v.intersect([
    CustomEngineVersionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of your CEV. The name format is 19.<i>customized_string</i>. For example, a valid CEV name is <code>19.my_cev1</code>. This setting is required for RDS Custom for Oracle, but optional for Amazon RDS. The combination of <code>Engine</code> and <code>EngineVersion</code> is unique per customer per Region.',
      ),
    ),
  ]),
  DatabaseInstallationFilesS3BucketName: v.optional(
    v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of an Amazon S3 bucket that contains database installation files for your CEV. For example, a valid bucket name is <code>my-custom-installation-files</code>.',
        ),
      ),
    ]),
  ),
  DatabaseInstallationFilesS3Prefix: v.optional(
    v.intersect([
      String255Schema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon S3 directory that contains the database installation files for your CEV. For example, a valid bucket name is <code>123456789012/cev1</code>. If this setting isn't specified, no prefix is assumed.",
        ),
      ),
    ]),
  ),
  ImageId: v.optional(
    v.intersect([
      String255Schema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the Amazon Machine Image (AMI). For RDS Custom for SQL Server, an AMI ID is required to create a CEV. For RDS Custom for Oracle, the default is the most recent AMI available, but you can specify an AMI ID that was used in a different Oracle CEV. Find the AMIs used by your CEVs by calling the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_DescribeDBEngineVersions.html">DescribeDBEngineVersions</a> operation.',
        ),
      ),
    ]),
  ),
  KMSKeyId: v.optional(
    v.intersect([
      KmsKeyIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services KMS key identifier for an encrypted CEV. A symmetric encryption KMS key is required for RDS Custom, but optional for Amazon RDS.</p> <p>If you have an existing symmetric encryption KMS key in your account, you can use it with RDS Custom. No further action is necessary. If you don\'t already have a symmetric encryption KMS key in your account, follow the instructions in <a href="https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html#create-symmetric-cmk"> Creating a symmetric encryption KMS key</a> in the <i>Amazon Web Services Key Management Service Developer Guide</i>.</p> <p>You can choose the same symmetric encryption key when you create a CEV and a DB instance, or choose different keys.</p>',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('An optional description of your CEV.')),
    ]),
  ),
  Manifest: v.optional(
    v.intersect([
      CustomDBEngineVersionManifestSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The CEV manifest, which is a JSON document that describes the installation .zip files stored in Amazon S3. Specify the name/value pairs in a file or a quoted string. RDS Custom applies the patches in the order in which they are listed.</p> <p>The following JSON fields are valid:</p> <dl> <dt>MediaImportTemplateVersion</dt> <dd> <p>Version of the CEV manifest. The date is in the format <code>YYYY-MM-DD</code>.</p> </dd> <dt>databaseInstallationFileNames</dt> <dd> <p>Ordered list of installation files for the CEV.</p> </dd> <dt>opatchFileNames</dt> <dd> <p>Ordered list of OPatch installers used for the Oracle DB engine.</p> </dd> <dt>psuRuPatchFileNames</dt> <dd> <p>The PSU and RU patches for this CEV.</p> </dd> <dt>OtherPatchFileNames</dt> <dd> <p>The patches that are not in the list of PSU and RU patches. Amazon RDS applies these patches after applying the PSU and RU patches.</p> </dd> </dl> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.preparing.manifest"> Creating the CEV manifest</a> in the <i>Amazon RDS User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(TagListSchema),
})

export type CreateCustomDBEngineVersionMessageSchema = v.InferOutput<
  typeof CreateCustomDBEngineVersionMessageSchema
>

export const CreateDBClusterEndpointMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
  DBClusterEndpointIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier to use for the new endpoint. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
  EndpointType: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of the endpoint, one of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
      ),
    ),
  ]),
  StaticMembers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of DB instance identifiers that are part of the custom endpoint group.',
        ),
      ),
    ]),
  ),
  ExcludedMembers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. This parameter is relevant only if the list of static members is empty.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags to be assigned to the Amazon RDS resource.')),
    ]),
  ),
})

export type CreateDBClusterEndpointMessageSchema = v.InferOutput<
  typeof CreateDBClusterEndpointMessageSchema
>

export const ScalingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      MinCapacity: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
          ),
        ),
      ]),
      MaxCapacity: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
          ),
        ),
      ]),
      AutoPause: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
          ),
        ),
      ]),
      SecondsUntilAutoPause: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
          ),
        ),
      ]),
      TimeoutAction: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
      SecondsBeforeTimeout: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type ScalingConfigurationSchema = v.InferOutput<typeof ScalingConfigurationSchema>

export const ServerlessV2ScalingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      MinCapacity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
          ),
        ),
      ]),
      MaxCapacity: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
  ),
)

export type ServerlessV2ScalingConfigurationSchema = v.InferOutput<
  typeof ServerlessV2ScalingConfigurationSchema
>

export const CreateDBClusterMessageSchema = v.pipe(
  v.object({
    AvailabilityZones: v.optional(
      v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of Availability Zones (AZs) where DB instances in the DB cluster can be created.</p> <p>For information on Amazon Web Services Regions and Availability Zones, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.RegionsAndAvailabilityZones.html">Choosing the Regions and Availability Zones</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    BackupRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days for which automated backups are retained.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Default: <code>1</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    CharacterSetName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the character set (<code>CharacterSet</code>) to associate the DB cluster with.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DatabaseName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name for your database of up to 64 alphanumeric characters. If you don't provide a name, Amazon RDS doesn't create a database in the DB cluster you are creating.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier for this DB cluster. This parameter is stored as a lowercase string.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        ),
      ),
    ]),
    DBClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB cluster parameter group to associate with this DB cluster. If you don't specify a value, then the default DB cluster parameter group for the specified DB engine and version is used.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DB cluster parameter group.</p> </li> </ul>",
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
            '<p>A list of EC2 VPC security groups to associate with this DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    DBSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A DB subnet group to associate with this DB cluster.</p> <p>This setting is required to create a Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB subnet group.</p> </li> <li> <p>Must not be <code>default</code>.</p> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>',
          ),
        ),
      ]),
    ),
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The database engine to use for this DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Valid Values: <code>aurora-mysql | aurora-postgresql | mysql | postgres</code> </p>',
        ),
      ),
    ]),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version number of the database engine to use.</p> <p>To list all of the available engine versions for Aurora MySQL version 2 (5.7-compatible) and version 3 (MySQL 8.0-compatible), use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>You can supply either <code>5.7</code> or <code>8.0</code> to use the default engine version for Aurora MySQL version 2 or version 3, respectively.</p> <p>To list all of the available engine versions for Aurora PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-postgresql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine postgres --query "DBEngineVersions[].EngineVersion"</code> </p> <p>For information about a specific engine, see the following topics:</p> <ul> <li> <p>Aurora MySQL - see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Updates.html">Database engine updates for Amazon Aurora MySQL</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> <li> <p>Aurora PostgreSQL - see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.Updates.20180305.html">Amazon Aurora PostgreSQL releases and engine versions</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> <li> <p>RDS for MySQL - see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MySQL.html#MySQL.Concepts.VersionMgmt">Amazon RDS for MySQL</a> in the <i>Amazon RDS User Guide</i>.</p> </li> <li> <p>RDS for PostgreSQL - see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts">Amazon RDS for PostgreSQL</a> in the <i>Amazon RDS User Guide</i>.</p> </li> </ul> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
            '<p>The port number on which the instances in the DB cluster accept connections.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Valid Values: <code>1150-65535</code> </p> <p>Default:</p> <ul> <li> <p>RDS for MySQL and Aurora MySQL - <code>3306</code> </p> </li> <li> <p>RDS for PostgreSQL and Aurora PostgreSQL - <code>5432</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MasterUsername: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the master user for the DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 16 letters or numbers.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> </li> </ul>",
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
            '<p>The password for the master database user.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 8 to 41 characters.</p> </li> <li> <p>Can contain any printable ASCII character except "/", """, or "@".</p> </li> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The option group to associate the DB cluster with.</p> <p>DB clusters are associated with a default option group that can't be modified.</p>",
          ),
        ),
      ]),
    ),
    PreferredBackupWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. To view the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.Backups.BackupWindow"> Backup window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
            '<p>The weekly time range during which system maintenance can occur.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.Maintenance.html#AdjustingTheMaintenanceWindow.Aurora"> Adjusting the Preferred DB Cluster Maintenance Window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>Days must be one of <code>Mon | Tue | Wed | Thu | Fri | Sat | Sun</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ReplicationSourceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the source DB instance or DB cluster if this DB cluster is created as a read replica.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Tags to assign to the DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    StorageEncrypted: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the DB cluster is encrypted.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
            "<p>The Amazon Web Services KMS key identifier for an encrypted DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>When a KMS key isn't specified in <code>KmsKeyId</code>:</p> <ul> <li> <p>If <code>ReplicationSourceIdentifier</code> identifies an encrypted source, then Amazon RDS uses the KMS key used to encrypt the source. Otherwise, Amazon RDS uses your default KMS key.</p> </li> <li> <p>If the <code>StorageEncrypted</code> parameter is enabled and <code>ReplicationSourceIdentifier</code> isn't specified, then Amazon RDS uses your default KMS key.</p> </li> </ul> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>If you create a read replica of an encrypted DB cluster in another Amazon Web Services Region, make sure to set <code>KmsKeyId</code> to a KMS key identifier that is valid in the destination Amazon Web Services Region. This KMS key is used to encrypt the read replica in that Amazon Web Services Region.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    PreSignedUrl: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When you are replicating a DB cluster from one Amazon Web Services GovCloud (US) Region to another, an URL that contains a Signature Version 4 signed request for the <code>CreateDBCluster</code> operation to be called in the source Amazon Web Services Region where the DB cluster is replicated from. Specify <code>PreSignedUrl</code> only when you are performing cross-Region replication from an encrypted DB cluster.</p> <p>The presigned URL must be a valid request for the <code>CreateDBCluster</code> API operation that can run in the source Amazon Web Services Region that contains the encrypted DB cluster to copy.</p> <p>The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>KmsKeyId</code> - The KMS key identifier for the KMS key to use to encrypt the copy of the DB cluster in the destination Amazon Web Services Region. This should refer to the same KMS key for both the <code>CreateDBCluster</code> operation that is called in the destination Amazon Web Services Region, and the operation contained in the presigned URL.</p> </li> <li> <p> <code>DestinationRegion</code> - The name of the Amazon Web Services Region that Aurora read replica will be created in.</p> </li> <li> <p> <code>ReplicationSourceIdentifier</code> - The DB cluster identifier for the encrypted DB cluster to be copied. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are copying an encrypted DB cluster from the us-west-2 Amazon Web Services Region, then your <code>ReplicationSourceIdentifier</code> would look like Example: <code>arn:aws:rds:us-west-2:123456789012:cluster:aurora-cluster1</code>.</p> </li> </ul> <p>To learn how to generate a Signature Version 4 signed request, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html"> Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html"> Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> </note> <p>Valid for Cluster Type: Aurora DB clusters only</p><note><p>If you supply a value for this operation\'s <code>SourceRegion</code> parameter, a pre-signed URL will be calculated on your behalf.</p></note>',
          ),
        ),
      ]),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    BacktrackWindow: v.optional(
      v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target backtrack window, in seconds. To disable backtracking, set this value to <code>0</code>.</p> <p>Valid for Cluster Type: Aurora MySQL DB clusters only</p> <p>Default: <code>0</code> </p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of log types that need to be enabled for exporting to CloudWatch Logs.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The following values are valid for each DB engine:</p> <ul> <li> <p>Aurora MySQL - <code>audit | error | general | slowquery</code> </p> </li> <li> <p>Aurora PostgreSQL - <code>postgresql</code> </p> </li> <li> <p>RDS for MySQL - <code>error | general | slowquery</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql | upgrade</code> </p> </li> </ul> <p>For more information about exporting CloudWatch Logs for Amazon RDS, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    EngineMode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DB engine mode of the DB cluster, either <code>provisioned</code> or <code>serverless</code>.</p> <p>The <code>serverless</code> engine mode only applies for Aurora Serverless v1 DB clusters.</p> <p>For information about limitations and requirements for Serverless DB clusters, see the following sections in the <i>Amazon Aurora User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html#aurora-serverless.limitations">Limitations of Aurora Serverless v1</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.requirements.html">Requirements for Aurora Serverless v2</a> </p> </li> </ul> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    ScalingConfiguration: v.optional(
      v.intersect([
        ScalingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For DB clusters in <code>serverless</code> DB engine mode, the scaling properties of the DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    GlobalClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The global cluster ID of an Aurora cluster that becomes the primary cluster in the new global database cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    EnableHttpEndpoint: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable the HTTP endpoint for an Aurora Serverless v1 DB cluster. By default, the HTTP endpoint is disabled.</p> <p>When enabled, the HTTP endpoint provides a connectionless web service API for running SQL queries on the Aurora Serverless v1 DB cluster. You can also query your database from inside the RDS console with the query editor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to copy all tags from the DB cluster to snapshots of the DB cluster. The default is not to copy them.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Active Directory directory ID to create the DB cluster in.</p> <p>For Amazon Aurora DB clusters, Amazon RDS can use Kerberos authentication to authenticate users that connect to the DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/kerberos-authentication.html">Kerberos authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DomainIAMRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    EnableGlobalWriteForwarding: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable this DB cluster to forward write operations to the primary cluster of a global cluster (Aurora global database). By default, write operations are not allowed on Aurora DB clusters that are secondary clusters in an Aurora global database.</p> <p>You can set this value only on Aurora DB clusters that are members of an Aurora global database. With this parameter enabled, a secondary cluster can forward writes to the current primary cluster, and the resulting changes are replicated back to this cluster. For the primary DB cluster of an Aurora global database, this value is used immediately if the primary is demoted by a global cluster API operation, but it does nothing until then.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DBClusterInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of each DB instance in the Multi-AZ DB cluster, for example <code>db.m6gd.xlarge</code>. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines.</p> <p>For the full list of DB instance classes and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB instance class</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required to create a Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    AllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of storage in gibibytes (GiB) to allocate to each DB instance in the Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>This setting is required to create a Multi-AZ DB cluster.</p>',
          ),
        ),
      ]),
    ),
    StorageType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The storage type to associate with the DB cluster.</p> <p>For information on storage types for Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html#aurora-storage-type">Storage configurations for Amazon Aurora DB clusters</a>. For information on storage types for Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/create-multi-az-db-cluster.html#create-multi-az-db-cluster-settings">Settings for creating Multi-AZ DB clusters</a>.</p> <p>This setting is required to create a Multi-AZ DB cluster.</p> <p>When specified for a Multi-AZ DB cluster, a value for the <code>Iops</code> parameter is required.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Valid Values:</p> <ul> <li> <p>Aurora DB clusters - <code>aurora | aurora-iopt1</code> </p> </li> <li> <p>Multi-AZ DB clusters - <code>io1</code> </p> </li> </ul> <p>Default:</p> <ul> <li> <p>Aurora DB clusters - <code>aurora</code> </p> </li> <li> <p>Multi-AZ DB clusters - <code>io1</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.</p> <p>For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required to create a Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Constraints:</p> <ul> <li> <p>Must be a multiple between .5 and 50 of the storage amount for the DB cluster.</p> </li> </ul>',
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
            "<p>Specifies whether the DB cluster is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB cluster isn't publicly accessible, it is an internal DB cluster with a DNS name that resolves to a private IP address.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Default: The default behavior varies depending on whether <code>DBSubnetGroupName</code> is specified.</p> <p>If <code>DBSubnetGroupName</code> isn't specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the default VPC in the target Region has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>If <code>DBSubnetGroupName</code> is specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the subnets are part of a VPC that has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether minor engine upgrades are applied automatically to the DB cluster during the maintenance window. By default, minor engine upgrades are applied automatically.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    MonitoringInterval: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB cluster. To turn off collecting Enhanced Monitoring metrics, specify <code>0</code>.</p> <p>If <code>MonitoringRoleArn</code> is specified, also set <code>MonitoringInterval</code> to a value other than <code>0</code>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Valid Values: <code>0 | 1 | 5 | 10 | 15 | 30 | 60</code> </p> <p>Default: <code>0</code> </p>',
          ),
        ),
      ]),
    ),
    MonitoringRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs. An example is <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.OS.html#USER_Monitoring.OS.Enabling">Setting up and enabling Enhanced Monitoring</a> in the <i>Amazon RDS User Guide</i>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than <code>0</code>, supply a <code>MonitoringRoleArn</code> value.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    EnablePerformanceInsights: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to turn on Performance Insights for the DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    PerformanceInsightsKMSKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you don't specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>",
          ),
        ),
      ]),
    ),
    PerformanceInsightsRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days to retain Performance Insights data.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p> <p>If you specify a retention period that isn't valid, such as <code>94</code>, Amazon RDS issues an error.</p>",
          ),
        ),
      ]),
    ),
    ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB cluster.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          ),
        ),
      ]),
    ),
    DBSystemId: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Reserved for future use.'))]),
    ),
    ManageMasterUserPassword: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Can\'t manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MasterUserSecretKmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If you don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    EnableLocalWriteForwarding: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether read replicas can forward write operations to the writer DB instance in the DB cluster. By default, write operations aren't allowed on reader DB instances.</p> <p>Valid for: Aurora DB clusters only</p>",
          ),
        ),
      ]),
    ),
    SourceRegion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the region that contains the source for the read replica.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateDBClusterMessageSchema = v.InferOutput<typeof CreateDBClusterMessageSchema>

export const CreateDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must not match the name of an existing DB cluster parameter group.</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>',
        ),
      ),
    ]),
    DBParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB cluster parameter group family name. A DB cluster parameter group can be associated with one and only one DB cluster parameter group family, and can be applied only to a DB cluster running a database engine and engine version compatible with that DB cluster parameter group family.</p> <p> <b>Aurora MySQL</b> </p> <p>Example: <code>aurora-mysql5.7</code>, <code>aurora-mysql8.0</code> </p> <p> <b>Aurora PostgreSQL</b> </p> <p>Example: <code>aurora-postgresql14</code> </p> <p> <b>RDS for MySQL</b> </p> <p>Example: <code>mysql8.0</code> </p> <p> <b>RDS for PostgreSQL</b> </p> <p>Example: <code>postgres12</code> </p> <p>To list all of the available parameter group families for a DB engine, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine &lt;engine&gt;</code> </p> <p>For example, to list all of the available parameter group families for the Aurora PostgreSQL DB engine, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine aurora-postgresql</code> </p> <note> <p>The output contains duplicates.</p> </note> <p>The following are the valid DB engine values:</p> <ul> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> </ul>',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the DB cluster parameter group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags to assign to the DB cluster parameter group.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateDBClusterParameterGroupMessageSchema = v.InferOutput<
  typeof CreateDBClusterParameterGroupMessageSchema
>

export const CreateDBClusterSnapshotMessageSchema = v.pipe(
  v.object({
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier of the DB cluster snapshot. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1-snapshot1</code> </p>",
        ),
      ),
    ]),
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier of the DB cluster to create a snapshot for. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags to be assigned to the DB cluster snapshot.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateDBClusterSnapshotMessageSchema = v.InferOutput<
  typeof CreateDBClusterSnapshotMessageSchema
>

export const CreateDBInstanceMessageSchema = v.pipe(
  v.object({
    DBName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The meaning of this parameter differs according to the database engine you use.</p> <p> <b>MySQL</b> </p> <p>The name of the database to create when the DB instance is created. If this parameter isn't specified, no database is created in the DB instance.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0-9).</p> </li> <li> <p>Can't be a word reserved by the specified database engine</p> </li> </ul> <p> <b>MariaDB</b> </p> <p>The name of the database to create when the DB instance is created. If this parameter isn't specified, no database is created in the DB instance.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0-9).</p> </li> <li> <p>Can't be a word reserved by the specified database engine</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>The name of the database to create when the DB instance is created. If this parameter isn't specified, a database named <code>postgres</code> is created in the DB instance.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 63 letters, numbers, or underscores.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0-9).</p> </li> <li> <p>Can't be a word reserved by the specified database engine</p> </li> </ul> <p> <b>Oracle</b> </p> <p>The Oracle System ID (SID) of the created DB instance. If you don't specify a value, the default value is <code>ORCL</code>. You can't specify the string <code>null</code>, or any other reserved word, for <code>DBName</code>.</p> <p>Default: <code>ORCL</code> </p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 8 characters</p> </li> </ul> <p> <b>Amazon RDS Custom for Oracle</b> </p> <p>The Oracle System ID (SID) of the created RDS Custom DB instance. If you don't specify a value, the default value is <code>ORCL</code> for non-CDBs and <code>RDSCDB</code> for CDBs.</p> <p>Default: <code>ORCL</code> </p> <p>Constraints:</p> <ul> <li> <p>It must contain 1 to 8 alphanumeric characters.</p> </li> <li> <p>It must contain a letter.</p> </li> <li> <p>It can't be a word reserved by the database engine.</p> </li> </ul> <p> <b>Amazon RDS Custom for SQL Server</b> </p> <p>Not applicable. Must be null.</p> <p> <b>SQL Server</b> </p> <p>Not applicable. Must be null.</p> <p> <b>Amazon Aurora MySQL</b> </p> <p>The name of the database to create when the primary DB instance of the Aurora MySQL DB cluster is created. If this parameter isn't specified for an Aurora MySQL DB cluster, no database is created in the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>It must contain 1 to 64 alphanumeric characters.</p> </li> <li> <p>It can't be a word reserved by the database engine.</p> </li> </ul> <p> <b>Amazon Aurora PostgreSQL</b> </p> <p>The name of the database to create when the primary DB instance of the Aurora PostgreSQL DB cluster is created. If this parameter isn't specified for an Aurora PostgreSQL DB cluster, a database named <code>postgres</code> is created in the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>It must contain 1 to 63 alphanumeric characters.</p> </li> <li> <p>It must begin with a letter. Subsequent characters can be letters, underscores, or digits (0 to 9).</p> </li> <li> <p>It can't be a word reserved by the database engine.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier for this DB instance. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>",
        ),
      ),
    ]),
    AllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of storage in gibibytes (GiB) to allocate for the DB instance.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Aurora cluster volumes automatically grow as the amount of data in your database increases, though you are only charged for the space that you use in an Aurora cluster volume.</p> <dl> <dt>Amazon RDS Custom</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 40 to 65536 for RDS Custom for Oracle, 16384 for RDS Custom for SQL Server.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 40 to 65536 for RDS Custom for Oracle, 16384 for RDS Custom for SQL Server.</p> </li> </ul> </dd> <dt>RDS for MariaDB</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 20 to 65536.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 100 to 65536.</p> </li> <li> <p>Magnetic storage (standard): Must be an integer from 5 to 3072.</p> </li> </ul> </dd> <dt>RDS for MySQL</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 20 to 65536.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 100 to 65536.</p> </li> <li> <p>Magnetic storage (standard): Must be an integer from 5 to 3072.</p> </li> </ul> </dd> <dt>RDS for Oracle</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 20 to 65536.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 100 to 65536.</p> </li> <li> <p>Magnetic storage (standard): Must be an integer from 10 to 3072.</p> </li> </ul> </dd> <dt>RDS for PostgreSQL</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3): Must be an integer from 20 to 65536.</p> </li> <li> <p>Provisioned IOPS storage (io1): Must be an integer from 100 to 65536.</p> </li> <li> <p>Magnetic storage (standard): Must be an integer from 5 to 3072.</p> </li> </ul> </dd> <dt>RDS for SQL Server</dt> <dd> <p>Constraints to the amount of storage for each storage type are the following:</p> <ul> <li> <p>General Purpose (SSD) storage (gp2, gp3):</p> <ul> <li> <p>Enterprise and Standard editions: Must be an integer from 20 to 16384.</p> </li> <li> <p>Web and Express editions: Must be an integer from 20 to 16384.</p> </li> </ul> </li> <li> <p>Provisioned IOPS storage (io1):</p> <ul> <li> <p>Enterprise and Standard editions: Must be an integer from 100 to 16384.</p> </li> <li> <p>Web and Express editions: Must be an integer from 100 to 16384.</p> </li> </ul> </li> <li> <p>Magnetic storage (standard):</p> <ul> <li> <p>Enterprise and Standard editions: Must be an integer from 20 to 1024.</p> </li> <li> <p>Web and Express editions: Must be an integer from 20 to 1024.</p> </li> </ul> </li> </ul> </dd> </dl>",
          ),
        ),
      ]),
    ),
    DBInstanceClass: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The compute and memory capacity of the DB instance, for example <code>db.m5.large</code>. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB instance classes</a> in the <i>Amazon RDS User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.DBInstanceClass.html">Aurora DB instance classes</a> in the <i>Amazon Aurora User Guide</i>.',
        ),
      ),
    ]),
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The database engine to use for this DB instance.</p> <p>Not every database engine is available in every Amazon Web Services Region.</p> <p>Valid Values:</p> <ul> <li> <p> <code>aurora-mysql</code> (for Aurora MySQL DB instances)</p> </li> <li> <p> <code>aurora-postgresql</code> (for Aurora PostgreSQL DB instances)</p> </li> <li> <p> <code>custom-oracle-ee</code> (for RDS Custom for Oracle DB instances)</p> </li> <li> <p> <code>custom-oracle-ee-cdb</code> (for RDS Custom for Oracle DB instances)</p> </li> <li> <p> <code>custom-sqlserver-ee</code> (for RDS Custom for SQL Server DB instances)</p> </li> <li> <p> <code>custom-sqlserver-se</code> (for RDS Custom for SQL Server DB instances)</p> </li> <li> <p> <code>custom-sqlserver-web</code> (for RDS Custom for SQL Server DB instances)</p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        ),
      ),
    ]),
    MasterUsername: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name for the master user.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The name for the master user is managed by the DB cluster.</p> <p>This setting is required for RDS DB instances.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 16 letters, numbers, or underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> </li> </ul>",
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
            '<p>The password for the master user.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. The password for the master user is managed by the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> <li> <p>Can include any printable ASCII character except "/", """, or "@".</p> </li> </ul> <p>Length Constraints:</p> <ul> <li> <p>RDS for MariaDB - Must contain from 8 to 41 characters.</p> </li> <li> <p>RDS for Microsoft SQL Server - Must contain from 8 to 128 characters.</p> </li> <li> <p>RDS for MySQL - Must contain from 8 to 41 characters.</p> </li> <li> <p>RDS for Oracle - Must contain from 8 to 30 characters.</p> </li> <li> <p>RDS for PostgreSQL - Must contain from 8 to 128 characters.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DBSecurityGroups: v.optional(
      v.intersect([
        DBSecurityGroupNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of DB security groups to associate with this DB instance.</p> <p>This setting applies to the legacy EC2-Classic platform, which is no longer used to create new DB instances. Use the <code>VpcSecurityGroupIds</code> setting instead.</p>',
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
            "<p>A list of Amazon EC2 VPC security groups to associate with this DB instance.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The associated list of EC2 VPC security groups is managed by the DB cluster.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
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
            "<p>The Availability Zone (AZ) where the database will be created. For information on Amazon Web Services Regions and Availability Zones, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RegionsAndAvailabilityZones.html\">Regions and Availability Zones</a>.</p> <p>For Amazon Aurora, each Aurora DB cluster hosts copies of its storage in three separate Availability Zones. Specify one of these Availability Zones. Aurora automatically chooses an appropriate Availability Zone if you don't specify one.</p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Constraints:</p> <ul> <li> <p>The <code>AvailabilityZone</code> parameter can't be specified if the DB instance is a Multi-AZ deployment.</p> </li> <li> <p>The specified Availability Zone must be in the same Amazon Web Services Region as the current endpoint.</p> </li> </ul> <p>Example: <code>us-east-1d</code> </p>",
          ),
        ),
      ]),
    ),
    DBSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A DB subnet group to associate with this DB instance.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB subnet group.</p> </li> <li> <p>Must not be <code>default</code>.</p> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>',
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
            '<p>The time range each week during which system maintenance can occur. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html#Concepts.DBMaintenance">Amazon RDS Maintenance Window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>The day values must be <code>mon | tue | wed | thu | fri | sat | sun</code>. </p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred backup window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DBParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB parameter group to associate with this DB instance. If you don't specify a value, then Amazon RDS uses the default DB parameter group for the specified DB engine and version.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    BackupRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days for which automated backups are retained. Setting this parameter to a positive number enables backups. Setting this parameter to <code>0</code> disables automated backups.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The retention period for automated backups is managed by the DB cluster.</p> <p>Default: <code>1</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35.</p> </li> <li> <p>Can't be set to 0 if the DB instance is a source to read replicas.</p> </li> <li> <p>Can't be set to 0 for an RDS Custom for Oracle DB instance.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    PreferredBackupWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter. The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Backup window</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. The daily time range for creating automated backups is managed by the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
            "<p>The port number on which the database accepts connections.</p> <p>This setting doesn't apply to Aurora DB instances. The port number is managed by the cluster.</p> <p>Valid Values: <code>1150-65535</code> </p> <p>Default:</p> <ul> <li> <p>RDS for MariaDB - <code>3306</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>1433</code> </p> </li> <li> <p>RDS for MySQL - <code>3306</code> </p> </li> <li> <p>RDS for Oracle - <code>1521</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>5432</code> </p> </li> </ul> <p>Constraints:</p> <ul> <li> <p>For RDS for Microsoft SQL Server, the value can't be <code>1234</code>, <code>1434</code>, <code>3260</code>, <code>3343</code>, <code>3389</code>, <code>47001</code>, or <code>49152-49156</code>.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    MultiAZ: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the DB instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p> <p>This setting doesn't apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (DB instance Availability Zones (AZs) are managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version number of the database engine to use.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. The version number of the database engine the DB instance uses is managed by the DB cluster.</p> <p>For a list of valid engine versions, use the <code>DescribeDBEngineVersions</code> operation.</p> <p>The following are the database engines and links to information about the major and minor versions that are available with Amazon RDS. Not every database engine is available for every Amazon Web Services Region.</p> <dl> <dt>Amazon RDS Custom for Oracle</dt> <dd> <p>A custom engine version (CEV) that you have previously created. This setting is required for RDS Custom for Oracle. The CEV name has the following format: 19.<i>customized_string</i>. A valid CEV name is <code>19.my_cev1</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-creating.html#custom-creating.create"> Creating an RDS Custom for Oracle DB instance</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>Amazon RDS Custom for SQL Server</dt> <dd> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-reqs-limits-MS.html">RDS Custom for SQL Server general requirements</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for MariaDB</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MariaDB.html#MariaDB.Concepts.VersionMgmt">MariaDB on Amazon RDS versions</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for Microsoft SQL Server</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SQLServer.html#SQLServer.Concepts.General.VersionSupport">Microsoft SQL Server versions on Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for MySQL</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MySQL.html#MySQL.Concepts.VersionMgmt">MySQL on Amazon RDS versions</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for Oracle</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.Oracle.PatchComposition.html">Oracle Database Engine release notes</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> <dt>RDS for PostgreSQL</dt> <dd> <p>For information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts">Amazon RDS for PostgreSQL versions and extensions</a> in the <i>Amazon RDS User Guide</i>.</p> </dd> </dl>',
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether minor engine upgrades are applied automatically to the DB instance during the maintenance window. By default, minor engine upgrades are applied automatically.</p> <p>If you create an RDS Custom DB instance, you must set <code>AutoMinorVersionUpgrade</code> to <code>false</code>.</p>',
          ),
        ),
      ]),
    ),
    LicenseModel: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The license model information for this DB instance.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p> <p>Valid Values:</p> <ul> <li> <p>RDS for MariaDB - <code>general-public-license</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>license-included</code> </p> </li> <li> <p>RDS for MySQL - <code>general-public-license</code> </p> </li> <li> <p>RDS for Oracle - <code>bring-your-own-license | license-included</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql-license</code> </p> </li> </ul>",
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of Provisioned IOPS (input/output operations per second) to initially allocate for the DB instance. For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html">Amazon RDS DB instance storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. Storage is managed by the DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>For RDS for MariaDB, MySQL, Oracle, and PostgreSQL - Must be a multiple between .5 and 50 of the storage amount for the DB instance.</p> </li> <li> <p>For RDS for SQL Server - Must be a multiple between 1 and 50 of the storage amount for the DB instance.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The option group to associate the DB instance with.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group. Also, that option group can't be removed from a DB instance after it is associated with a DB instance.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    CharacterSetName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>For supported engines, the character set (<code>CharacterSet</code>) to associate the DB instance with.</p> <p>This setting doesn't apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora - The character set is managed by the DB cluster. For more information, see <code>CreateDBCluster</code>.</p> </li> <li> <p>RDS Custom - However, if you need to change the character set, you can change it on the database itself.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    NcharCharacterSetName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the NCHAR character set for the Oracle DB instance.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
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
            "<p>Specifies whether the DB instance is publicly accessible.</p> <p>When the DB instance is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB instance's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB instance's VPC. Access to the DB instance is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB instance doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>Default: The default behavior varies depending on whether <code>DBSubnetGroupName</code> is specified.</p> <p>If <code>DBSubnetGroupName</code> isn't specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB instance is private.</p> </li> <li> <p>If the default VPC in the target Region has an internet gateway attached to it, the DB instance is public.</p> </li> </ul> <p>If <code>DBSubnetGroupName</code> is specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB instance is private.</p> </li> <li> <p>If the subnets are part of a VPC that has an internet gateway attached to it, the DB instance is public.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags to assign to the DB instance.')),
      ]),
    ),
    DBClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier of the DB cluster that this DB instance will belong to.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    StorageType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The storage type to associate with the DB instance.</p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Storage is managed by the DB cluster.</p> <p>Valid Values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>Default: <code>io1</code>, if the <code>Iops</code> parameter is specified. Otherwise, <code>gp2</code>.</p>",
          ),
        ),
      ]),
    ),
    TdeCredentialArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    TdeCredentialPassword: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The password for the given ARN from the key store in order to access the device.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    StorageEncrypted: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifes whether the DB instance is encrypted. By default, it isn't encrypted.</p> <p>For RDS Custom DB instances, either enable this setting or leave it unset. Otherwise, Amazon RDS reports an error.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The encryption for DB instances is managed by the DB cluster.</p>",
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
            "<p>The Amazon Web Services KMS key identifier for an encrypted DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The Amazon Web Services KMS key identifier is managed by the DB cluster. For more information, see <code>CreateDBCluster</code>.</p> <p>If <code>StorageEncrypted</code> is enabled, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>For Amazon RDS Custom, a KMS key is required for DB instances. For most RDS engines, if you leave this parameter empty while enabling <code>StorageEncrypted</code>, the engine uses the default KMS key. However, RDS Custom doesn't use the default key when this parameter is empty. You must explicitly specify a key.</p>",
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Active Directory directory ID to create the DB instance in. Currently, only Microsoft SQL Server, MySQL, Oracle, and PostgreSQL DB instances can be created in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (The domain is managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DomainFqdn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          ),
        ),
      ]),
    ),
    DomainOu: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          ),
        ),
      ]),
    ),
    DomainAuthSecretArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>',
          ),
        ),
      ]),
    ),
    DomainDnsIps: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
          ),
        ),
      ]),
    ),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether to copy tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Copying tags to snapshots is managed by the DB cluster. Setting this value for an Aurora DB instance has no effect on the DB cluster setting.</p>",
          ),
        ),
      ]),
    ),
    MonitoringInterval: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collection of Enhanced Monitoring metrics, specify <code>0</code>.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must set <code>MonitoringInterval</code> to a value other than <code>0</code>.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values: <code>0 | 1 | 5 | 10 | 15 | 30 | 60</code> </p> <p>Default: <code>0</code> </p>",
          ),
        ),
      ]),
    ),
    MonitoringRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN for the IAM role that permits RDS to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.OS.html#USER_Monitoring.OS.Enabling">Setting Up and Enabling Enhanced Monitoring</a> in the <i>Amazon RDS User Guide</i>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than <code>0</code>, then you must supply a <code>MonitoringRoleArn</code> value.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          ),
        ),
      ]),
    ),
    DomainIAMRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>This setting doesn't apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (The domain is managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    PromotionTier: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The order of priority in which an Aurora Replica is promoted to the primary instance after a failure of the existing primary instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html#Aurora.Managing.FaultTolerance"> Fault Tolerance for an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p> <p>Default: <code>1</code> </p> <p>Valid Values: <code>0 - 15</code> </p>',
          ),
        ),
      ]),
    ),
    Timezone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone of the DB instance. The time zone parameter is currently supported only by <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SQLServer.html#SQLServer.Concepts.General.TimeZone">Microsoft SQL Server</a>.',
          ),
        ),
      ]),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (Mapping Amazon Web Services IAM accounts to database accounts is managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    EnablePerformanceInsights: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable Performance Insights for the DB instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html">Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          ),
        ),
      ]),
    ),
    PerformanceInsightsKMSKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you don't specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    PerformanceInsightsRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days to retain Performance Insights data.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p> <p>If you specify a retention period that isn't valid, such as <code>94</code>, Amazon RDS returns an error.</p>",
          ),
        ),
      ]),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of log types that need to be enabled for exporting to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch"> Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (CloudWatch Logs exports are managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul> <p>The following values are valid for each DB engine:</p> <ul> <li> <p>RDS for MariaDB - <code>audit | error | general | slowquery</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>agent | error</code> </p> </li> <li> <p>RDS for MySQL - <code>audit | error | general | slowquery</code> </p> </li> <li> <p>RDS for Oracle - <code>alert | audit | listener | trace | oemagent</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql | upgrade</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ProcessorFeatures: v.optional(
      v.intersect([
        ProcessorFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the DB instance has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html\"> Deleting a DB Instance</a>.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. You can enable or disable deletion protection for the DB cluster. For more information, see <code>CreateDBCluster</code>. DB instances in a DB cluster can be deleted even when deletion protection is enabled for the DB cluster.</p>",
          ),
        ),
      ]),
    ),
    MaxAllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (Storage is managed by the DB cluster.)</p> </li> <li> <p>RDS Custom</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    EnableCustomerOwnedIp: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts DB instance.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    CustomIamInstanceProfile: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance.</p> <p>This setting is required for RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    BackupTarget: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The location for storing automated backups and manual snapshots.</p> <p>Valie Values:</p> <ul> <li> <p> <code>outposts</code> (Amazon Web Services Outposts)</p> </li> <li> <p> <code>region</code> (Amazon Web Services Region)</p> </li> </ul> <p>Default: <code>region</code> </p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB instance.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          ),
        ),
      ]),
    ),
    StorageThroughput: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The storage throughput value for the DB instance.</p> <p>This setting applies only to the <code>gp3</code> storage type.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    ManageMasterUserPassword: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Can\'t manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MasterUserSecretKmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If you don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>",
          ),
        ),
      ]),
    ),
    CACertificateIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The CA certificate identifier to use for the DB instance\'s server certificate.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    DBSystemId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Oracle system identifier (SID), which is the name of the Oracle database instance that manages your database files. In this context, the term "Oracle database instance" refers exclusively to the system global area (SGA) and Oracle background processes. If you don\'t specify a SID, the value defaults to <code>RDSCDB</code>. The Oracle SID is also the name of your CDB.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateDBInstanceMessageSchema = v.InferOutput<typeof CreateDBInstanceMessageSchema>

export const CreateDBInstanceReadReplicaMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB instance identifier of the read replica. This identifier is the unique key that identifies a DB instance. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
  SourceDBInstanceIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the DB instance that will act as the source for the read replica. Each DB instance can have up to 15 read replicas, with the exception of Oracle and SQL Server, which can have up to five.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier of an existing MySQL, MariaDB, Oracle, PostgreSQL, or SQL Server DB instance.</p> </li> <li> <p>Can\'t be specified if the <code>SourceDBClusterIdentifier</code> parameter is also specified.</p> </li> <li> <p>For the limitations of Oracle read replicas, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.limitations.html#oracle-read-replicas.limitations.versions-and-licenses">Version and licensing considerations for RDS for Oracle replicas</a> in the <i>Amazon RDS User Guide</i>.</p> </li> <li> <p>For the limitations of SQL Server read replicas, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/SQLServer.ReadReplicas.html#SQLServer.ReadReplicas.Limitations">Read replica limitations with SQL Server</a> in the <i>Amazon RDS User Guide</i>.</p> </li> <li> <p>The specified DB instance must have automatic backups enabled, that is, its backup retention period must be greater than 0.</p> </li> <li> <p>If the source DB instance is in the same Amazon Web Services Region as the read replica, specify a valid DB instance identifier.</p> </li> <li> <p>If the source DB instance is in a different Amazon Web Services Region from the read replica, specify a valid DB instance ARN. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing">Constructing an ARN for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>. This doesn\'t apply to SQL Server or RDS Custom, which don\'t support cross-Region replicas.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DBInstanceClass: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The compute and memory capacity of the read replica, for example db.m4.large. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Default: Inherits from the source DB instance.</p>',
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
          "<p>The Availability Zone (AZ) where the read replica will be created.</p> <p>Default: A random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p>",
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
          '<p>The port number that the DB instance uses for connections.</p> <p>Default: Inherits from the source DB instance</p> <p>Valid Values: <code>1150-65535</code> </p>',
        ),
      ),
    ]),
  ),
  MultiAZ: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A value that indicates whether the read replica is in a Multi-AZ deployment.</p> <p>You can create a read replica as a Multi-AZ DB instance. RDS creates a standby of your replica in another Availability Zone for failover support for the replica. Creating your read replica as a Multi-AZ DB instance is independent of whether the source is a Multi-AZ DB instance or a Multi-AZ DB cluster.</p> <p>This setting doesn't apply to RDS Custom.</p>",
        ),
      ),
    ]),
  ),
  AutoMinorVersionUpgrade: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A value that indicates whether minor engine upgrades are applied automatically to the read replica during the maintenance window.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: Inherits from the source DB instance</p>",
        ),
      ),
    ]),
  ),
  Iops: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for the DB instance.',
        ),
      ),
    ]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The option group the DB instance is associated with. If omitted, the option group associated with the source instance or cluster is used.</p> <note> <p>For SQL Server, you must use the option group associated with the source.</p> </note> <p>This setting doesn't apply to RDS Custom.</p>",
        ),
      ),
    ]),
  ),
  DBParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the DB parameter group to associate with this DB instance.</p> <p>If you do not specify a value for <code>DBParameterGroupName</code>, then Amazon RDS uses the <code>DBParameterGroup</code> of source DB instance for a same Region read replica, or the default <code>DBParameterGroup</code> for the specified DB engine for a cross-Region read replica.</p> <p>Specifying a parameter group for this operation is only supported for MySQL and Oracle DB instances. It isn't supported for RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul>",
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
          "<p>A value that indicates whether the DB instance is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
        ),
      ),
    ]),
  ),
  Tags: v.optional(TagListSchema),
  DBSubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies a DB subnet group for the DB instance. The new DB instance is created in the VPC associated with the DB subnet group. If no DB subnet group is specified, then the new DB instance isn't created in a VPC.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBSubnetGroup.</p> </li> <li> <p>The specified DB subnet group must be in the same Amazon Web Services Region in which the operation is running.</p> </li> <li> <p>All read replicas in one Amazon Web Services Region that are created from the same source DB instance must either:&gt;</p> <ul> <li> <p>Specify DB subnet groups from the same VPC. All these read replicas are created in the same VPC.</p> </li> <li> <p>Not specify a DB subnet group. All these read replicas are created outside of any VPC.</p> </li> </ul> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>",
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
          "<p>A list of Amazon EC2 VPC security groups to associate with the read replica.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
        ),
      ),
    ]),
  ),
  StorageType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the storage type to be associated with the read replica.</p> <p>Valid values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>Default: <code>io1</code> if the <code>Iops</code> parameter is specified, otherwise <code>gp2</code> </p>',
        ),
      ),
    ]),
  ),
  CopyTagsToSnapshot: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether to copy all tags from the read replica to snapshots of the read replica. By default, tags are not copied.',
        ),
      ),
    ]),
  ),
  MonitoringInterval: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the read replica. To disable collecting Enhanced Monitoring metrics, specify 0. The default is 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Valid Values: <code>0, 1, 5, 10, 15, 30, 60</code> </p>",
        ),
      ),
    ]),
  ),
  MonitoringRoleArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN for the IAM role that permits RDS to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, go to <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.html#USER_Monitoring.OS.IAMRole">To create an IAM role for Amazon RDS Enhanced Monitoring</a> in the <i>Amazon RDS User Guide</i>.</p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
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
          "<p>The Amazon Web Services KMS key identifier for an encrypted read replica.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you create an encrypted read replica in the same Amazon Web Services Region as the source DB instance or Multi-AZ DB cluster, don't specify a value for this parameter. A read replica in the same Amazon Web Services Region is always encrypted with the same KMS key as the source DB instance or cluster.</p> <p>If you create an encrypted read replica in a different Amazon Web Services Region, then you must specify a KMS key identifier for the destination Amazon Web Services Region. KMS keys are specific to the Amazon Web Services Region that they are created in, and you can't use KMS keys from one Amazon Web Services Region in another Amazon Web Services Region.</p> <p>You can't create an encrypted read replica from an unencrypted DB instance or Multi-AZ DB cluster.</p> <p>This setting doesn't apply to RDS Custom, which uses the same KMS key as the primary replica.</p>",
        ),
      ),
    ]),
  ),
  PreSignedUrl: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>When you are creating a read replica from one Amazon Web Services GovCloud (US) Region to another or from one China Amazon Web Services Region to another, the URL that contains a Signature Version 4 signed request for the <code>CreateDBInstanceReadReplica</code> API operation in the source Amazon Web Services Region that contains the source DB instance.</p> <p>This setting applies only to Amazon Web Services GovCloud (US) Regions and China Amazon Web Services Regions. It's ignored in other Amazon Web Services Regions.</p> <p>This setting applies only when replicating from a source DB <i>instance</i>. Source DB clusters aren't supported in Amazon Web Services GovCloud (US) Regions and China Amazon Web Services Regions.</p> <p>You must specify this parameter when you create an encrypted read replica from another Amazon Web Services Region by using the Amazon RDS API. Don't specify <code>PreSignedUrl</code> when you are creating an encrypted read replica in the same Amazon Web Services Region.</p> <p>The presigned URL must be a valid request for the <code>CreateDBInstanceReadReplica</code> API operation that can run in the source Amazon Web Services Region that contains the encrypted source DB instance. The presigned URL request must contain the following parameter values:</p> <ul> <li> <p> <code>DestinationRegion</code> - The Amazon Web Services Region that the encrypted read replica is created in. This Amazon Web Services Region is the same one where the <code>CreateDBInstanceReadReplica</code> operation is called that contains this presigned URL.</p> <p>For example, if you create an encrypted DB instance in the us-west-1 Amazon Web Services Region, from a source DB instance in the us-east-2 Amazon Web Services Region, then you call the <code>CreateDBInstanceReadReplica</code> operation in the us-east-1 Amazon Web Services Region and provide a presigned URL that contains a call to the <code>CreateDBInstanceReadReplica</code> operation in the us-west-2 Amazon Web Services Region. For this example, the <code>DestinationRegion</code> in the presigned URL must be set to the us-east-1 Amazon Web Services Region.</p> </li> <li> <p> <code>KmsKeyId</code> - The KMS key identifier for the key to use to encrypt the read replica in the destination Amazon Web Services Region. This is the same identifier for both the <code>CreateDBInstanceReadReplica</code> operation that is called in the destination Amazon Web Services Region, and the operation contained in the presigned URL.</p> </li> <li> <p> <code>SourceDBInstanceIdentifier</code> - The DB instance identifier for the encrypted DB instance to be replicated. This identifier must be in the Amazon Resource Name (ARN) format for the source Amazon Web Services Region. For example, if you are creating an encrypted read replica from a DB instance in the us-west-2 Amazon Web Services Region, then your <code>SourceDBInstanceIdentifier</code> looks like the following example: <code>arn:aws:rds:us-west-2:123456789012:instance:mysql-instance1-20161115</code>.</p> </li> </ul> <p>To learn how to generate a Signature Version 4 signed request, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html\">Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href=\"https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html\">Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> <p> <code>SourceRegion</code> isn't supported for SQL Server, because Amazon RDS for SQL Server doesn't support cross-Region read replicas.</p> </note> <p>This setting doesn't apply to RDS Custom.</p><note><p>If you supply a value for this operation's <code>SourceRegion</code> parameter, a pre-signed URL will be calculated on your behalf.</p></note>",
        ),
      ),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information about IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
        ),
      ),
    ]),
  ),
  EnablePerformanceInsights: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to enable Performance Insights for the read replica.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html">Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
        ),
      ),
    ]),
  ),
  PerformanceInsightsKMSKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>This setting doesn't apply to RDS Custom.</p>",
        ),
      ),
    ]),
  ),
  PerformanceInsightsRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The number of days to retain Performance Insights data. The default is 7 days. The following values are valid:</p> <ul> <li> <p>7</p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23</p> </li> <li> <p>731</p> </li> </ul> <p>For example, the following values are valid:</p> <ul> <li> <p>93 (3 months * 31)</p> </li> <li> <p>341 (11 months * 31)</p> </li> <li> <p>589 (19 months * 31)</p> </li> <li> <p>731</p> </li> </ul> <p>If you specify a retention period such as 94, which isn't a valid value, RDS issues an error.</p> <p>This setting doesn't apply to RDS Custom.</p>",
        ),
      ),
    ]),
  ),
  EnableCloudwatchLogsExports: v.optional(
    v.intersect([
      LogTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of logs that the new DB instance is to export to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
        ),
      ),
    ]),
  ),
  ProcessorFeatures: v.optional(
    v.intersect([
      ProcessorFeatureListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p>",
        ),
      ),
    ]),
  ),
  UseDefaultProcessorFeatures: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A value that indicates whether the DB instance class of the DB instance uses its default processor features.</p> <p>This setting doesn't apply to RDS Custom.</p>",
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
        ),
      ),
    ]),
  ),
  Domain: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Active Directory directory ID to create the DB instance in. Currently, only MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances can be created in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
        ),
      ),
    ]),
  ),
  DomainIAMRoleName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the IAM role to be used when making API calls to the Directory Service.</p> <p>This setting doesn't apply to RDS Custom.</p>",
        ),
      ),
    ]),
  ),
  DomainFqdn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
        ),
      ),
    ]),
  ),
  DomainOu: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
        ),
      ),
    ]),
  ),
  DomainAuthSecretArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>',
        ),
      ),
    ]),
  ),
  DomainDnsIps: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
        ),
      ),
    ]),
  ),
  ReplicaMode: v.optional(
    v.intersect([
      ReplicaModeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The open mode of the replica database: mounted or read-only.</p> <note> <p>This parameter is only supported for Oracle DB instances.</p> </note> <p>Mounted DB replicas are included in Oracle Database Enterprise Edition. The main use case for mounted replicas is cross-Region disaster recovery. The primary database doesn't use Active Data Guard to transmit information to the mounted replica. Because it doesn't accept user connections, a mounted replica can't serve a read-only workload.</p> <p>You can create a combination of mounted and read-only DB replicas for the same primary DB instance. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.html\">Working with Oracle Read Replicas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For RDS Custom, you must specify this parameter and set it to <code>mounted</code>. The value won't be set by default. After replica creation, you can manage the open mode manually.</p>",
        ),
      ),
    ]),
  ),
  MaxAllocatedStorage: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  CustomIamInstanceProfile: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance. The instance profile must meet the following requirements:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required for RDS Custom.</p>',
        ),
      ),
    ]),
  ),
  NetworkType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The network type of the DB instance.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for read replica. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
        ),
      ),
    ]),
  ),
  StorageThroughput: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the storage throughput value for the read replica.</p> <p>This setting doesn't apply to RDS Custom or Amazon Aurora.</p>",
        ),
      ),
    ]),
  ),
  EnableCustomerOwnedIp: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts read replica.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the read replica from outside of its virtual private cloud (VPC) on your local network.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  AllocatedStorage: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount of storage (in gibibytes) to allocate initially for the read replica. Follow the allocation rules specified in <code>CreateDBInstance</code>.</p> <note> <p>Be sure to allocate enough storage for your read replica so that the create operation can succeed. You can also allocate additional storage for future growth.</p> </note>',
        ),
      ),
    ]),
  ),
  SourceDBClusterIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier of the Multi-AZ DB cluster that will act as the source for the read replica. Each DB cluster can have up to 15 read replicas.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier of an existing Multi-AZ DB cluster.</p> </li> <li> <p>Can't be specified if the <code>SourceDBInstanceIdentifier</code> parameter is also specified.</p> </li> <li> <p>The specified DB cluster must have automatic backups enabled, that is, its backup retention period must be greater than 0.</p> </li> <li> <p>The source DB cluster must be in the same Amazon Web Services Region as the read replica. Cross-Region replication isn't supported.</p> </li> </ul>",
        ),
      ),
    ]),
  ),
  SourceRegion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the region that contains the source for the read replica.'),
      ),
    ]),
  ),
})

export type CreateDBInstanceReadReplicaMessageSchema = v.InferOutput<
  typeof CreateDBInstanceReadReplicaMessageSchema
>

export const CreateDBParameterGroupMessageSchema = v.pipe(
  v.object({
    DBParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <note> <p>This value is stored as a lowercase string.</p> </note>",
        ),
      ),
    ]),
    DBParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB parameter group family name. A DB parameter group can be associated with one and only one DB parameter group family, and can be applied only to a DB instance running a database engine and engine version compatible with that DB parameter group family.</p> <p>To list all of the available parameter group families for a DB engine, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine &lt;engine&gt;</code> </p> <p>For example, to list all of the available parameter group families for the MySQL DB engine, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --query "DBEngineVersions[].DBParameterGroupFamily" --engine mysql</code> </p> <note> <p>The output contains duplicates.</p> </note> <p>The following are the valid DB engine values:</p> <ul> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the DB parameter group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags to assign to the DB parameter group.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateDBParameterGroupMessageSchema = v.InferOutput<
  typeof CreateDBParameterGroupMessageSchema
>

export const DBProxyNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type DBProxyNameSchema = v.InferOutput<typeof DBProxyNameSchema>

export const DBProxyEndpointNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type DBProxyEndpointNameSchema = v.InferOutput<typeof DBProxyEndpointNameSchema>

export const CreateDBProxyEndpointRequestSchema = v.object({
  DBProxyName: v.intersect([
    DBProxyNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the DB proxy associated with the DB proxy endpoint that you create.',
      ),
    ),
  ]),
  DBProxyEndpointName: v.intersect([
    DBProxyEndpointNameSchema,
    v.pipe(v.any(), v.description('The name of the DB proxy endpoint to create.')),
  ]),
  VpcSubnetIds: v.intersect([
    StringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The VPC subnet IDs for the DB proxy endpoint that you create. You can specify a different set of subnet IDs than for the original DB proxy.',
      ),
    ),
  ]),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The VPC security group IDs for the DB proxy endpoint that you create. You can specify a different set of security group IDs than for the original DB proxy. The default is the default security group for the VPC.',
        ),
      ),
    ]),
  ),
  TargetRole: v.optional(
    v.intersect([
      DBProxyEndpointTargetRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether the DB proxy endpoint can be used for read/write or read-only operations. The default is <code>READ_WRITE</code>. The only role that proxies for RDS for Microsoft SQL Server support is <code>READ_WRITE</code>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(TagListSchema),
})

export type CreateDBProxyEndpointRequestSchema = v.InferOutput<
  typeof CreateDBProxyEndpointRequestSchema
>

export const EngineFamilySchema = v.picklist(['MYSQL', 'POSTGRESQL', 'SQLSERVER'])

export type EngineFamilySchema = v.InferOutput<typeof EngineFamilySchema>

export const UserAuthConfigListSchema = v.array(UserAuthConfigSchema)

export type UserAuthConfigListSchema = v.InferOutput<typeof UserAuthConfigListSchema>

export const CreateDBProxyRequestSchema = v.object({
  DBProxyName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "The identifier for the proxy. This name must be unique for all proxies owned by your Amazon Web Services account in the specified Amazon Web Services Region. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
      ),
    ),
  ]),
  EngineFamily: v.intersect([
    EngineFamilySchema,
    v.pipe(
      v.any(),
      v.description(
        'The kinds of databases that the proxy can connect to. This value determines which database network protocol the proxy recognizes when it interprets network traffic to and from the database. For Aurora MySQL, RDS for MariaDB, and RDS for MySQL databases, specify <code>MYSQL</code>. For Aurora PostgreSQL and RDS for PostgreSQL databases, specify <code>POSTGRESQL</code>. For RDS for Microsoft SQL Server, specify <code>SQLSERVER</code>.',
      ),
    ),
  ]),
  Auth: v.intersect([
    UserAuthConfigListSchema,
    v.pipe(v.any(), v.description('The authorization mechanism that the proxy uses.')),
  ]),
  RoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that the proxy uses to access secrets in Amazon Web Services Secrets Manager.',
      ),
    ),
  ]),
  VpcSubnetIds: v.intersect([
    StringListSchema,
    v.pipe(v.any(), v.description('One or more VPC subnet IDs to associate with the new proxy.')),
  ]),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description('One or more VPC security group IDs to associate with the new proxy.'),
      ),
    ]),
  ),
  RequireTLS: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean parameter that specifies whether Transport Layer Security (TLS) encryption is required for connections to the proxy. By enabling this setting, you can enforce encrypted TLS connections to the proxy.',
        ),
      ),
    ]),
  ),
  IdleClientTimeout: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds that a connection to the proxy can be inactive before the proxy disconnects it. You can set this value higher or lower than the connection timeout limit for the associated database.',
        ),
      ),
    ]),
  ),
  DebugLogging: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether the proxy includes detailed information about SQL statements in its logs. This information helps you to debug issues involving SQL behavior or the performance and scalability of the proxy connections. The debug information includes the text of SQL statements that you submit through the proxy. Thus, only enable this setting when needed for debugging, and only when you have security measures in place to safeguard any sensitive information that appears in the logs.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional set of key-value pairs to associate arbitrary data of your choosing with the proxy.',
        ),
      ),
    ]),
  ),
})

export type CreateDBProxyRequestSchema = v.InferOutput<typeof CreateDBProxyRequestSchema>

export const CreateDBSecurityGroupMessageSchema = v.pipe(
  v.object({
    DBSecurityGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name for the DB security group. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can\'t end with a hyphen or contain two consecutive hyphens</p> </li> <li> <p>Must not be "Default"</p> </li> </ul> <p>Example: <code>mysecuritygroup</code> </p>',
        ),
      ),
    ]),
    DBSecurityGroupDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the DB security group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags to assign to the DB security group.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateDBSecurityGroupMessageSchema = v.InferOutput<
  typeof CreateDBSecurityGroupMessageSchema
>

export const CreateDBSnapshotMessageSchema = v.pipe(
  v.object({
    DBSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier for the DB snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Can't be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
        ),
      ),
    ]),
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the DB instance that you want to create the snapshot of.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
        ),
      ),
    ]),
    Tags: v.optional(TagListSchema),
  }),
  v.description('<p/>'),
)

export type CreateDBSnapshotMessageSchema = v.InferOutput<typeof CreateDBSnapshotMessageSchema>

export const SubnetIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type SubnetIdentifierListSchema = v.InferOutput<typeof SubnetIdentifierListSchema>

export const CreateDBSubnetGroupMessageSchema = v.pipe(
  v.object({
    DBSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name for the DB subnet group. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 letters, numbers, periods, underscores, spaces, or hyphens.</p> </li> <li> <p>Must not be default.</p> </li> <li> <p>First character must be a letter.</p> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>',
        ),
      ),
    ]),
    DBSubnetGroupDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description for the DB subnet group.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(v.any(), v.description('The EC2 Subnet IDs for the DB subnet group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags to assign to the DB subnet group.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateDBSubnetGroupMessageSchema = v.InferOutput<
  typeof CreateDBSubnetGroupMessageSchema
>

export const CreateEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the subscription.</p> <p>Constraints: The name must be less than 255 characters.</p>',
        ),
      ),
    ]),
    SnsTopicArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
        ),
      ),
    ]),
    SourceType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you set this parameter to <code>db-instance</code>. For RDS Proxy events, specify <code>db-proxy</code>. If this value isn't specified, all events are returned.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> | <code>db-proxy</code> </p>",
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
            'A list of event categories for a particular source type (<code>SourceType</code>) that you want to subscribe to. You can see a list of the categories for a given source type in the "Amazon RDS event categories and event messages" section of the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.Messages.html"> <i>Amazon RDS User Guide</i> </a> or the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Events.Messages.html"> <i>Amazon Aurora User Guide</i> </a>. You can also see this list by using the <code>DescribeEventCategories</code> operation.',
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
            "<p>The list of identifiers of the event sources for which events are returned. If not specified, then all sources are included in the response. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens. It can't end with a hyphen or contain two consecutive hyphens.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIds</code> are supplied, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is a DB instance, a <code>DBInstanceIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster, a <code>DBClusterIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster snapshot, a <code>DBClusterSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is an RDS Proxy, a <code>DBProxyName</code> value must be supplied.</p> </li> </ul>",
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
            "A value that indicates whether to activate the subscription. If the event notification subscription isn't activated, the subscription is created but not active.",
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
  }),
  v.description('<p/>'),
)

export type CreateEventSubscriptionMessageSchema = v.InferOutput<
  typeof CreateEventSubscriptionMessageSchema
>

export const CreateGlobalClusterMessageSchema = v.partial(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The cluster identifier for this global database cluster. This parameter is stored as a lowercase string.',
        ),
      ),
    ]),
    SourceDBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Resource Name (ARN) to use as the primary cluster of the global database.</p> <p>If you provide a value for this parameter, don't specify values for the following settings because Amazon Aurora uses the values from the specified source DB cluster:</p> <ul> <li> <p> <code>DatabaseName</code> </p> </li> <li> <p> <code>Engine</code> </p> </li> <li> <p> <code>EngineVersion</code> </p> </li> <li> <p> <code>StorageEncrypted</code> </p> </li> </ul>",
        ),
      ),
    ]),
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The database engine to use for this global database cluster.</p> <p>Valid Values: <code>aurora-mysql | aurora-postgresql</code> </p> <p>Constraints:</p> <ul> <li> <p>Can't be specified if <code>SourceDBClusterIdentifier</code> is specified. In this case, Amazon Aurora uses the engine of the source DB cluster.</p> </li> </ul>",
        ),
      ),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The engine version to use for this global database cluster.</p> <p>Constraints:</p> <ul> <li> <p>Can't be specified if <code>SourceDBClusterIdentifier</code> is specified. In this case, Amazon Aurora uses the engine version of the source DB cluster.</p> </li> </ul>",
        ),
      ),
    ]),
    DeletionProtection: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to enable deletion protection for the new global database cluster. The global database can't be deleted when deletion protection is enabled.",
        ),
      ),
    ]),
    DatabaseName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name for your database of up to 64 alphanumeric characters. If you don't specify a name, Amazon Aurora doesn't create a database in the global database cluster.</p> <p>Constraints:</p> <ul> <li> <p>Can't be specified if <code>SourceDBClusterIdentifier</code> is specified. In this case, Amazon Aurora uses the database name from the source DB cluster.</p> </li> </ul>",
        ),
      ),
    ]),
    StorageEncrypted: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies whether to enable storage encryption for the new global database cluster.</p> <p>Constraints:</p> <ul> <li> <p>Can't be specified if <code>SourceDBClusterIdentifier</code> is specified. In this case, Amazon Aurora uses the setting from the source DB cluster.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type CreateGlobalClusterMessageSchema = v.InferOutput<
  typeof CreateGlobalClusterMessageSchema
>

export const CreateOptionGroupMessageSchema = v.pipe(
  v.object({
    OptionGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the name of the option group to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>myoptiongroup</code> </p>",
        ),
      ),
    ]),
    EngineName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the name of the engine that this option group should be associated with.</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        ),
      ),
    ]),
    MajorEngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the major version of the engine that this option group should be associated with.',
        ),
      ),
    ]),
    OptionGroupDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the option group.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags to assign to the option group.')),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateOptionGroupMessageSchema = v.InferOutput<typeof CreateOptionGroupMessageSchema>

export const CustomEngineVersionStatusSchema = v.picklist([
  'available',
  'inactive',
  'inactive-except-restore',
])

export type CustomEngineVersionStatusSchema = v.InferOutput<typeof CustomEngineVersionStatusSchema>

export const DBClusterIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type DBClusterIdentifierSchema = v.InferOutput<typeof DBClusterIdentifierSchema>

export const DeleteBlueGreenDeploymentRequestSchema = v.object({
  BlueGreenDeploymentIdentifier: v.intersect([
    BlueGreenDeploymentIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The unique identifier of the blue/green deployment to delete. This parameter isn't case-sensitive.</p> <p>Constraints: </p> <ul> <li> <p>Must match an existing blue/green deployment identifier.</p> </li> </ul>",
      ),
    ),
  ]),
  DeleteTarget: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether to delete the resources in the green environment. You can\'t specify this option if the blue/green deployment <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_BlueGreenDeployment.html">status</a> is <code>SWITCHOVER_COMPLETED</code>.',
        ),
      ),
    ]),
  ),
})

export type DeleteBlueGreenDeploymentRequestSchema = v.InferOutput<
  typeof DeleteBlueGreenDeploymentRequestSchema
>

export const DeleteCustomDBEngineVersionMessageSchema = v.object({
  Engine: v.intersect([
    CustomEngineNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The database engine. The only supported engines are <code>custom-oracle-ee</code> and <code>custom-oracle-ee-cdb</code>.',
      ),
    ),
  ]),
  EngineVersion: v.intersect([
    CustomEngineVersionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The custom engine version (CEV) for your DB instance. This option is required for RDS Custom, but optional for Amazon RDS. The combination of <code>Engine</code> and <code>EngineVersion</code> is unique per customer per Amazon Web Services Region.',
      ),
    ),
  ]),
})

export type DeleteCustomDBEngineVersionMessageSchema = v.InferOutput<
  typeof DeleteCustomDBEngineVersionMessageSchema
>

export const DeleteDBClusterAutomatedBackupMessageSchema = v.object({
  DbClusterResourceId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "The identifier for the source DB cluster, which can't be changed and which is unique to an Amazon Web Services Region.",
      ),
    ),
  ]),
})

export type DeleteDBClusterAutomatedBackupMessageSchema = v.InferOutput<
  typeof DeleteDBClusterAutomatedBackupMessageSchema
>

export const DeleteDBClusterEndpointMessageSchema = v.object({
  DBClusterEndpointIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier associated with the custom endpoint. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
})

export type DeleteDBClusterEndpointMessageSchema = v.InferOutput<
  typeof DeleteDBClusterEndpointMessageSchema
>

export const DeleteDBClusterMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The DB cluster identifier for the DB cluster to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing DBClusterIdentifier.</p> </li> </ul>",
        ),
      ),
    ]),
    SkipFinalSnapshot: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether to skip the creation of a final DB cluster snapshot before the DB cluster is deleted. If skip is specified, no DB cluster snapshot is created. If skip isn't specified, a DB cluster snapshot is created before the DB cluster is deleted. By default, skip isn't specified, and the DB cluster snapshot is created. By default, this parameter is disabled.</p> <note> <p>You must specify a <code>FinalDBSnapshotIdentifier</code> parameter if <code>SkipFinalSnapshot</code> is disabled.</p> </note>",
          ),
        ),
      ]),
    ),
    FinalDBSnapshotIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The DB cluster snapshot identifier of the new DB cluster snapshot created when <code>SkipFinalSnapshot</code> is disabled.</p> <note> <p>Specifying this parameter and also skipping the creation of a final DB cluster snapshot with the <code>SkipFinalShapshot</code> parameter results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    DeleteAutomatedBackups: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value that indicates whether to remove automated backups immediately after the DB cluster is deleted. This parameter isn't case-sensitive. The default is to remove automated backups immediately after the DB cluster is deleted.",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DeleteDBClusterMessageSchema = v.InferOutput<typeof DeleteDBClusterMessageSchema>

export const DeleteDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the DB cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB cluster parameter group.</p> </li> <li> <p>You can't delete a default DB cluster parameter group.</p> </li> <li> <p>Can't be associated with any DB clusters.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteDBClusterParameterGroupMessageSchema = v.InferOutput<
  typeof DeleteDBClusterParameterGroupMessageSchema
>

export const DeleteDBClusterSnapshotMessageSchema = v.pipe(
  v.object({
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the DB cluster snapshot to delete.</p> <p>Constraints: Must be the name of an existing DB cluster snapshot in the <code>available</code> state.</p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteDBClusterSnapshotMessageSchema = v.InferOutput<
  typeof DeleteDBClusterSnapshotMessageSchema
>

export const DeleteDBInstanceAutomatedBackupMessageSchema = v.pipe(
  v.partial(
    v.object({
      DbiResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.",
          ),
        ),
      ]),
      DBInstanceAutomatedBackupsArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the automated backups to delete, for example, <code>arn:aws:rds:us-east-1:123456789012:auto-backup:ab-L2IJCEXJP7XQ7HOJ4SIEXAMPLE</code>.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Parameter input for the <code>DeleteDBInstanceAutomatedBackup</code> operation.'),
)

export type DeleteDBInstanceAutomatedBackupMessageSchema = v.InferOutput<
  typeof DeleteDBInstanceAutomatedBackupMessageSchema
>

export const DeleteDBInstanceMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The DB instance identifier for the DB instance to be deleted. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing DB instance.</p> </li> </ul>",
        ),
      ),
    ]),
    SkipFinalSnapshot: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether to skip the creation of a final DB snapshot before deleting the instance. If you enable this parameter, RDS doesn't create a DB snapshot. If you don't enable this parameter, RDS creates a DB snapshot before the DB instance is deleted. By default, skip isn't enabled, and the DB snapshot is created.</p> <note> <p>If you don't enable this parameter, you must specify the <code>FinalDBSnapshotIdentifier</code> parameter.</p> </note> <p>When a DB instance is in a failure state and has a status of <code>failed</code>, <code>incompatible-restore</code>, or <code>incompatible-network</code>, RDS can delete the instance only if you enable this parameter.</p> <p>If you delete a read replica or an RDS Custom instance, you must enable this setting.</p> <p>This setting is required for RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    FinalDBSnapshotIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The <code>DBSnapshotIdentifier</code> of the new <code>DBSnapshot</code> created when the <code>SkipFinalSnapshot</code> parameter is disabled.</p> <note> <p>If you enable this parameter and also enable SkipFinalShapshot, the command results in an error.</p> </note> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters or numbers.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Can't be specified when deleting a read replica.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    DeleteAutomatedBackups: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value that indicates whether to remove automated backups immediately after the DB instance is deleted. This parameter isn't case-sensitive. The default is to remove automated backups immediately after the DB instance is deleted.",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DeleteDBInstanceMessageSchema = v.InferOutput<typeof DeleteDBInstanceMessageSchema>

export const DeleteDBParameterGroupMessageSchema = v.pipe(
  v.object({
    DBParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing DB parameter group</p> </li> <li> <p>You can't delete a default DB parameter group</p> </li> <li> <p>Can't be associated with any DB instances</p> </li> </ul>",
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteDBParameterGroupMessageSchema = v.InferOutput<
  typeof DeleteDBParameterGroupMessageSchema
>

export const DeleteDBProxyEndpointRequestSchema = v.object({
  DBProxyEndpointName: v.intersect([
    DBProxyEndpointNameSchema,
    v.pipe(v.any(), v.description('The name of the DB proxy endpoint to delete.')),
  ]),
})

export type DeleteDBProxyEndpointRequestSchema = v.InferOutput<
  typeof DeleteDBProxyEndpointRequestSchema
>

export const DeleteDBProxyRequestSchema = v.object({
  DBProxyName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB proxy to delete.')),
  ]),
})

export type DeleteDBProxyRequestSchema = v.InferOutput<typeof DeleteDBProxyRequestSchema>

export const DeleteDBSecurityGroupMessageSchema = v.pipe(
  v.object({
    DBSecurityGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB security group to delete.</p> <note> <p>You can\'t delete the default DB security group.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can\'t end with a hyphen or contain two consecutive hyphens</p> </li> <li> <p>Must not be "Default"</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteDBSecurityGroupMessageSchema = v.InferOutput<
  typeof DeleteDBSecurityGroupMessageSchema
>

export const DeleteDBSnapshotMessageSchema = v.pipe(
  v.object({
    DBSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB snapshot identifier.</p> <p>Constraints: Must be the name of an existing DB snapshot in the <code>available</code> state.</p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteDBSnapshotMessageSchema = v.InferOutput<typeof DeleteDBSnapshotMessageSchema>

export const DeleteDBSubnetGroupMessageSchema = v.pipe(
  v.object({
    DBSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the database subnet group to delete.</p> <note> <p>You can't delete the default subnet group.</p> </note> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mydbsubnetgroup</code> </p>",
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteDBSubnetGroupMessageSchema = v.InferOutput<
  typeof DeleteDBSubnetGroupMessageSchema
>

export const DeleteEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the RDS event notification subscription you want to delete.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteEventSubscriptionMessageSchema = v.InferOutput<
  typeof DeleteEventSubscriptionMessageSchema
>

export const DeleteGlobalClusterMessageSchema = v.object({
  GlobalClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The cluster identifier of the global database cluster being deleted.'),
    ),
  ]),
})

export type DeleteGlobalClusterMessageSchema = v.InferOutput<
  typeof DeleteGlobalClusterMessageSchema
>

export const DeleteOptionGroupMessageSchema = v.pipe(
  v.object({
    OptionGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the option group to be deleted.</p> <note> <p>You can't delete default option groups.</p> </note>",
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteOptionGroupMessageSchema = v.InferOutput<typeof DeleteOptionGroupMessageSchema>

export const DeregisterDBProxyTargetsRequestSchema = v.object({
  DBProxyName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the <code>DBProxy</code> that is associated with the <code>DBProxyTargetGroup</code>.',
      ),
    ),
  ]),
  TargetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the <code>DBProxyTargetGroup</code>.')),
    ]),
  ),
  DBInstanceIdentifiers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('One or more DB instance identifiers.')),
    ]),
  ),
  DBClusterIdentifiers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('One or more DB cluster identifiers.')),
    ]),
  ),
})

export type DeregisterDBProxyTargetsRequestSchema = v.InferOutput<
  typeof DeregisterDBProxyTargetsRequestSchema
>

export const DescribeAccountAttributesMessageSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type DescribeAccountAttributesMessageSchema = v.InferOutput<
  typeof DescribeAccountAttributesMessageSchema
>

export const FilterListSchema = v.array(v.intersect([FilterSchema, v.any()]))

export type FilterListSchema = v.InferOutput<typeof FilterListSchema>

export const MaxRecordsSchema = v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(100))

export type MaxRecordsSchema = v.InferOutput<typeof MaxRecordsSchema>

export const DescribeBlueGreenDeploymentsRequestSchema = v.partial(
  v.object({
    BlueGreenDeploymentIdentifier: v.intersect([
      BlueGreenDeploymentIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The blue/green deployment identifier. If you specify this parameter, the response only includes information about the specific blue/green deployment. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing blue/green deployment identifier.</p> </li> </ul>",
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter that specifies one or more blue/green deployments to describe.</p> <p>Valid Values:</p> <ul> <li> <p> <code>blue-green-deployment-identifier</code> - Accepts system-generated identifiers for blue/green deployments. The results list only includes information about the blue/green deployments with the specified identifiers.</p> </li> <li> <p> <code>blue-green-deployment-name</code> - Accepts user-supplied names for blue/green deployments. The results list only includes information about the blue/green deployments with the specified names.</p> </li> <li> <p> <code>source</code> - Accepts source databases for a blue/green deployment. The results list only includes information about the blue/green deployments with the specified source databases.</p> </li> <li> <p> <code>target</code> - Accepts target databases for a blue/green deployment. The results list only includes information about the blue/green deployments with the specified target databases.</p> </li> </ul>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeBlueGreenDeployments</code> request. If you specify this parameter, the response only includes records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints:</p> <ul> <li> <p>Must be a minimum of 20.</p> </li> <li> <p>Can't exceed 100.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type DescribeBlueGreenDeploymentsRequestSchema = v.InferOutput<
  typeof DescribeBlueGreenDeploymentsRequestSchema
>

export const DescribeCertificatesMessageSchema = v.pipe(
  v.partial(
    v.object({
      CertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user-supplied certificate identifier. If this parameter is specified, information for only the identified certificate is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing CertificateIdentifier.</p> </li> </ul>",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeCertificates</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeCertificatesMessageSchema = v.InferOutput<
  typeof DescribeCertificatesMessageSchema
>

export const DescribeDBClusterAutomatedBackupsMessageSchema = v.partial(
  v.object({
    DbClusterResourceId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The resource ID of the DB cluster that is the source of the automated backup. This parameter isn't case-sensitive.",
        ),
      ),
    ]),
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "(Optional) The user-supplied DB cluster identifier. If this parameter is specified, it must match the identifier of an existing DB cluster. It returns information from the specific DB cluster's automated backup. This parameter isn't case-sensitive.",
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter that specifies which resources to return based on status.</p> <p>Supported filters are the following:</p> <ul> <li> <p> <code>status</code> </p> <ul> <li> <p> <code>retained</code> - Automated backups for deleted clusters and after backup replication is stopped.</p> </li> </ul> </li> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and Amazon Resource Names (ARNs). The results list includes only information about the DB cluster automated backups identified by these ARNs.</p> </li> <li> <p> <code>db-cluster-resource-id</code> - Accepts DB resource identifiers and Amazon Resource Names (ARNs). The results list includes only information about the DB cluster resources identified by these ARNs.</p> </li> </ul> <p>Returns all resources by default. The status for each resource is specified in the response.</p>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token provided in the previous request. If this parameter is specified the response includes only records beyond the marker, up to <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBClusterAutomatedBackupsMessageSchema = v.InferOutput<
  typeof DescribeDBClusterAutomatedBackupsMessageSchema
>

export const DescribeDBClusterBacktracksMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The DB cluster identifier of the DB cluster to be described. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
        ),
      ),
    ]),
    BacktrackIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If specified, this value is the backtrack identifier of the backtrack to be described.</p> <p>Constraints:</p> <ul> <li> <p>Must contain a valid universally unique identifier (UUID). For more information about UUIDs, see <a href="https://en.wikipedia.org/wiki/Universally_unique_identifier">Universally unique identifier</a>.</p> </li> </ul> <p>Example: <code>123e4567-e89b-12d3-a456-426655440000</code> </p>',
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies one or more DB clusters to describe. Supported filters include the following:</p> <ul> <li> <p> <code>db-cluster-backtrack-id</code> - Accepts backtrack identifiers. The results list includes information about only the backtracks identified by these identifiers.</p> </li> <li> <p> <code>db-cluster-backtrack-status</code> - Accepts any of the following backtrack status values:</p> <ul> <li> <p> <code>applying</code> </p> </li> <li> <p> <code>completed</code> </p> </li> <li> <p> <code>failed</code> </p> </li> <li> <p> <code>pending</code> </p> </li> </ul> <p>The results list includes information about only the backtracks identified by these values.</p> </li> </ul>',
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
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous <code>DescribeDBClusterBacktracks</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeDBClusterBacktracksMessageSchema = v.InferOutput<
  typeof DescribeDBClusterBacktracksMessageSchema
>

export const DescribeDBClusterEndpointsMessageSchema = v.partial(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is stored as a lowercase string.',
        ),
      ),
    ]),
    DBClusterEndpointIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the endpoint to describe. This parameter is stored as a lowercase string.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of name-value pairs that define which endpoints to include in the output. The filters are specified as name-value pairs, in the format <code>Name=<i>endpoint_type</i>,Values=<i>endpoint_type1</i>,<i>endpoint_type2</i>,...</code>. <code>Name</code> can be one of: <code>db-cluster-endpoint-type</code>, <code>db-cluster-endpoint-custom-type</code>, <code>db-cluster-endpoint-id</code>, <code>db-cluster-endpoint-status</code>. <code>Values</code> for the <code> db-cluster-endpoint-type</code> filter can be one or more of: <code>reader</code>, <code>writer</code>, <code>custom</code>. <code>Values</code> for the <code>db-cluster-endpoint-custom-type</code> filter can be one or more of: <code>reader</code>, <code>any</code>. <code>Values</code> for the <code>db-cluster-endpoint-status</code> filter can be one or more of: <code>available</code>, <code>creating</code>, <code>deleting</code>, <code>inactive</code>, <code>modifying</code>.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeDBClusterEndpoints</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDBClusterEndpointsMessageSchema = v.InferOutput<
  typeof DescribeDBClusterEndpointsMessageSchema
>

export const DescribeDBClusterParameterGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a specific DB cluster parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBClusterParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeDBClusterParameterGroupsMessageSchema = v.InferOutput<
  typeof DescribeDBClusterParameterGroupsMessageSchema
>

export const DescribeDBClusterParametersMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a specific DB cluster parameter group to return parameter details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
        ),
      ),
    ]),
    Source: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates to return only parameters for a specific source. Parameter sources can be <code>engine</code>, <code>service</code>, or <code>customer</code>.',
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
    ),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous <code>DescribeDBClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeDBClusterParametersMessageSchema = v.InferOutput<
  typeof DescribeDBClusterParametersMessageSchema
>

export const DescribeDBClusterSnapshotAttributesMessageSchema = v.pipe(
  v.object({
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the DB cluster snapshot to describe the attributes for.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DescribeDBClusterSnapshotAttributesMessageSchema = v.InferOutput<
  typeof DescribeDBClusterSnapshotAttributesMessageSchema
>

export const DescribeDBClusterSnapshotsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the DB cluster to retrieve the list of DB cluster snapshots for. This parameter can't be used in conjunction with the <code>DBClusterSnapshotIdentifier</code> parameter. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBCluster.</p> </li> </ul>",
          ),
        ),
      ]),
      DBClusterSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A specific DB cluster snapshot identifier to describe. This parameter can't be used in conjunction with the <code>DBClusterIdentifier</code> parameter. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBClusterSnapshot.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>",
          ),
        ),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of DB cluster snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all DB cluster snapshots that have been automatically taken by Amazon RDS for my Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all DB cluster snapshots that have been taken by my Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual DB cluster snapshots that have been shared to my Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all DB cluster snapshots that have been marked as public.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual DB cluster snapshots are returned. You can include shared DB cluster snapshots with these results by enabling the <code>IncludeShared</code> parameter. You can include public DB cluster snapshots with these results by enabling the <code>IncludePublic</code> parameter.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies one or more DB cluster snapshots to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs).</p> </li> <li> <p> <code>db-cluster-snapshot-id</code> - Accepts DB cluster snapshot identifiers.</p> </li> <li> <p> <code>snapshot-type</code> - Accepts types of DB cluster snapshots.</p> </li> <li> <p> <code>engine</code> - Accepts names of database engines.</p> </li> </ul>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBClusterSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      IncludeShared: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to include shared manual DB cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore. By default, these snapshots are not included.</p> <p>You can give an Amazon Web Services account permission to restore a manual DB cluster snapshot from another Amazon Web Services account by the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
          ),
        ),
      ]),
      IncludePublic: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to include manual DB cluster snapshots that are public and can be copied or restored by any Amazon Web Services account. By default, the public snapshots are not included.</p> <p>You can share a manual DB cluster snapshot as public by using the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
          ),
        ),
      ]),
      DbClusterResourceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A specific DB cluster resource ID to describe.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeDBClusterSnapshotsMessageSchema = v.InferOutput<
  typeof DescribeDBClusterSnapshotsMessageSchema
>

export const DescribeDBClustersMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user-supplied DB cluster identifier or the Amazon Resource Name (ARN) of the DB cluster. If this parameter is specified, information for only the specific DB cluster is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DB cluster identifier.</p> </li> </ul>",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies one or more DB clusters to describe.</p> <p>Supported Filters:</p> <ul> <li> <p> <code>clone-group-id</code> - Accepts clone group identifiers. The results list only includes information about the DB clusters associated with these clone groups.</p> </li> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list only includes information about the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-cluster-resource-id</code> - Accepts DB cluster resource identifiers. The results list will only include information about the DB clusters identified by these DB cluster resource identifiers.</p> </li> <li> <p> <code>domain</code> - Accepts Active Directory directory IDs. The results list only includes information about the DB clusters associated with these domains.</p> </li> <li> <p> <code>engine</code> - Accepts engine names. The results list only includes information about the DB clusters for these engines.</p> </li> </ul>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      IncludeShared: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the output includes information about clusters shared from other Amazon Web Services accounts.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeDBClustersMessageSchema = v.InferOutput<typeof DescribeDBClustersMessageSchema>

export const DescribeDBEngineVersionsMessageSchema = v.partial(
  v.object({
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The database engine to return.</p> <p>Valid Values:</p> <ul> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>custom-oracle-ee</code> </p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        ),
      ),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The database engine version to return.</p> <p>Example: <code>5.1.49</code> </p>',
        ),
      ),
    ]),
    DBParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a specific DB parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBParameterGroupFamily.</p> </li> </ul>',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter that specifies one or more DB engine versions to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-parameter-group-family</code> - Accepts parameter groups family names. The results list only includes information about the DB engine versions for these parameter group families.</p> </li> <li> <p> <code>engine</code> - Accepts engine names. The results list only includes information about the DB engine versions for these engines.</p> </li> <li> <p> <code>engine-mode</code> - Accepts DB engine modes. The results list only includes information about the DB engine versions for these engine modes. Valid DB engine modes are the following:</p> <ul> <li> <p> <code>global</code> </p> </li> <li> <p> <code>multimaster</code> </p> </li> <li> <p> <code>parallelquery</code> </p> </li> <li> <p> <code>provisioned</code> </p> </li> <li> <p> <code>serverless</code> </p> </li> </ul> </li> <li> <p> <code>engine-version</code> - Accepts engine versions. The results list only includes information about the DB engine versions for these engine versions.</p> </li> <li> <p> <code>status</code> - Accepts engine version statuses. The results list only includes information about the DB engine versions for these statuses. Valid statuses are the following:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>deprecated</code> </p> </li> </ul> </li> </ul>',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    DefaultOnly: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether only the default version of the specified engine or engine and major version combination is returned.',
        ),
      ),
    ]),
    ListSupportedCharacterSets: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to list the supported character sets for each engine version.</p> <p>If this parameter is enabled and the requested engine supports the <code>CharacterSetName</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported character sets for each engine version.</p> <p>For RDS Custom, the default is not to list supported character sets. If you set <code>ListSupportedCharacterSets</code> to <code>true</code>, RDS Custom returns no results.</p>',
        ),
      ),
    ]),
    ListSupportedTimezones: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to list the supported time zones for each engine version.</p> <p>If this parameter is enabled and the requested engine supports the <code>TimeZone</code> parameter for <code>CreateDBInstance</code>, the response includes a list of supported time zones for each engine version.</p> <p>For RDS Custom, the default is not to list supported time zones. If you set <code>ListSupportedTimezones</code> to <code>true</code>, RDS Custom returns no results.</p>',
        ),
      ),
    ]),
    IncludeAll: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "A value that indicates whether to include engine versions that aren't available in the list. The default is to list only available engine versions.",
        ),
      ),
    ]),
  }),
)

export type DescribeDBEngineVersionsMessageSchema = v.InferOutput<
  typeof DescribeDBEngineVersionsMessageSchema
>

export const DescribeDBInstanceAutomatedBackupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DbiResourceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource ID of the DB instance that is the source of the automated backup. This parameter isn't case-sensitive.",
          ),
        ),
      ]),
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "(Optional) The user-supplied instance identifier. If this parameter is specified, it must match the identifier of an existing DB instance. It returns information from the specific DB instance's automated backup. This parameter isn't case-sensitive.",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies which resources to return based on status.</p> <p>Supported filters are the following:</p> <ul> <li> <p> <code>status</code> </p> <ul> <li> <p> <code>active</code> - Automated backups for current instances.</p> </li> <li> <p> <code>creating</code> - Automated backups that are waiting for the first automated snapshot to be available.</p> </li> <li> <p> <code>retained</code> - Automated backups for deleted instances and after backup replication is stopped.</p> </li> </ul> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and Amazon Resource Names (ARNs). The results list includes only information about the DB instance automated backups identified by these ARNs.</p> </li> <li> <p> <code>dbi-resource-id</code> - Accepts DB resource identifiers and Amazon Resource Names (ARNs). The results list includes only information about the DB instance resources identified by these ARNs.</p> </li> </ul> <p>Returns all resources by default. The status for each resource is specified in the response.</p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token provided in the previous request. If this parameter is specified the response includes only records beyond the marker, up to <code>MaxRecords</code>.',
          ),
        ),
      ]),
      DBInstanceAutomatedBackupsArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the replicated automated backups, for example, <code>arn:aws:rds:us-east-1:123456789012:auto-backup:ab-L2IJCEXJP7XQ7HOJ4SIEXAMPLE</code>.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Parameter input for DescribeDBInstanceAutomatedBackups.'),
)

export type DescribeDBInstanceAutomatedBackupsMessageSchema = v.InferOutput<
  typeof DescribeDBInstanceAutomatedBackupsMessageSchema
>

export const DescribeDBInstancesMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The user-supplied instance identifier or the Amazon Resource Name (ARN) of the DB instance. If this parameter is specified, information from only the specific DB instance is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DB instance.</p> </li> </ul>",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies one or more DB instances to describe.</p> <p>Supported Filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list only includes information about the DB instances associated with the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance Amazon Resource Names (ARNs). The results list only includes information about the DB instances identified by these ARNs.</p> </li> <li> <p> <code>dbi-resource-id</code> - Accepts DB instance resource identifiers. The results list only includes information about the DB instances identified by these DB instance resource identifiers.</p> </li> <li> <p> <code>domain</code> - Accepts Active Directory directory IDs. The results list only includes information about the DB instances associated with these domains.</p> </li> <li> <p> <code>engine</code> - Accepts engine names. The results list only includes information about the DB instances for these engines.</p> </li> </ul>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBInstances</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeDBInstancesMessageSchema = v.InferOutput<
  typeof DescribeDBInstancesMessageSchema
>

export const DescribeDBLogFilesMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The customer-assigned name of the DB instance that contains the log files you want to list.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
        ),
      ),
    ]),
    FilenameContains: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the available log files for log file names that contain the specified string.',
          ),
        ),
      ]),
    ),
    FileLastWritten: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the available log files for files written since the specified date, in POSIX timestamp format with milliseconds.',
          ),
        ),
      ]),
    ),
    FileSize: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the available log files for files larger than the specified size.',
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
    ),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to include in the response. If more records exist than the specified MaxRecords value, a pagination token called a marker is included in the response so you can retrieve the remaining results.',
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
            'The pagination token provided in the previous request. If this parameter is specified the response includes only records beyond the marker, up to MaxRecords.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeDBLogFilesMessageSchema = v.InferOutput<typeof DescribeDBLogFilesMessageSchema>

export const DescribeDBParameterGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBParameterGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeDBParameterGroupsMessageSchema = v.InferOutput<
  typeof DescribeDBParameterGroupsMessageSchema
>

export const DescribeDBParametersMessageSchema = v.object({
  DBParameterGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of a specific DB parameter group to return details for.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> </ul>',
      ),
    ),
  ]),
  Source: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The parameter types to return.</p> <p>Default: All parameter types returned</p> <p>Valid Values: <code>user | system | engine-default</code> </p>',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
          'An optional pagination token provided by a previous <code>DescribeDBParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeDBParametersMessageSchema = v.InferOutput<
  typeof DescribeDBParametersMessageSchema
>

export const DescribeDBProxiesRequestSchema = v.partial(
  v.object({
    DBProxyName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the DB proxy. If you omit this parameter, the output includes information about all DB proxies owned by your Amazon Web Services account ID.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeDBProxiesRequestSchema = v.InferOutput<typeof DescribeDBProxiesRequestSchema>

export const DescribeDBProxyEndpointsRequestSchema = v.partial(
  v.object({
    DBProxyName: v.intersect([
      DBProxyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the DB proxy whose endpoints you want to describe. If you omit this parameter, the output includes information about all DB proxy endpoints associated with all your DB proxies.',
        ),
      ),
    ]),
    DBProxyEndpointName: v.intersect([
      DBProxyEndpointNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a DB proxy endpoint to describe. If you omit this parameter, the output includes information about all DB proxy endpoints associated with the specified proxy.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeDBProxyEndpointsRequestSchema = v.InferOutput<
  typeof DescribeDBProxyEndpointsRequestSchema
>

export const DescribeDBProxyTargetGroupsRequestSchema = v.object({
  DBProxyName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the <code>DBProxy</code> associated with the target group.'),
    ),
  ]),
  TargetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the <code>DBProxyTargetGroup</code> to describe.'),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  ),
})

export type DescribeDBProxyTargetGroupsRequestSchema = v.InferOutput<
  typeof DescribeDBProxyTargetGroupsRequestSchema
>

export const DescribeDBProxyTargetsRequestSchema = v.object({
  DBProxyName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The identifier of the <code>DBProxyTarget</code> to describe.')),
  ]),
  TargetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the <code>DBProxyTargetGroup</code> to describe.'),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  ),
})

export type DescribeDBProxyTargetsRequestSchema = v.InferOutput<
  typeof DescribeDBProxyTargetsRequestSchema
>

export const DescribeDBSecurityGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB security group to return details for.')),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBSecurityGroups</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeDBSecurityGroupsMessageSchema = v.InferOutput<
  typeof DescribeDBSecurityGroupsMessageSchema
>

export const DescribeDBSnapshotAttributesMessageSchema = v.pipe(
  v.object({
    DBSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the DB snapshot to describe the attributes for.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DescribeDBSnapshotAttributesMessageSchema = v.InferOutput<
  typeof DescribeDBSnapshotAttributesMessageSchema
>

export const DescribeDBSnapshotsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the DB instance to retrieve the list of DB snapshots for. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBInstance.</p> </li> </ul>",
          ),
        ),
      ]),
      DBSnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A specific DB snapshot identifier to describe. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the identifier of an existing DBSnapshot.</p> </li> <li> <p>If this identifier is for an automated snapshot, the <code>SnapshotType</code> parameter must also be specified.</p> </li> </ul>',
          ),
        ),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of snapshots to be returned. You can specify one of the following values:</p> <ul> <li> <p> <code>automated</code> - Return all DB snapshots that have been automatically taken by Amazon RDS for my Amazon Web Services account.</p> </li> <li> <p> <code>manual</code> - Return all DB snapshots that have been taken by my Amazon Web Services account.</p> </li> <li> <p> <code>shared</code> - Return all manual DB snapshots that have been shared to my Amazon Web Services account.</p> </li> <li> <p> <code>public</code> - Return all DB snapshots that have been marked as public.</p> </li> <li> <p> <code>awsbackup</code> - Return the DB snapshots managed by the Amazon Web Services Backup service.</p> <p>For information about Amazon Web Services Backup, see the <a href=\"https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html\"> <i>Amazon Web Services Backup Developer Guide.</i> </a> </p> <p>The <code>awsbackup</code> type does not apply to Aurora.</p> </li> </ul> <p>If you don't specify a <code>SnapshotType</code> value, then both automated and manual snapshots are returned. Shared and public DB snapshots are not included in the returned results by default. You can include shared snapshots with these results by enabling the <code>IncludeShared</code> parameter. You can include public snapshots with these results by enabling the <code>IncludePublic</code> parameter.</p> <p>The <code>IncludeShared</code> and <code>IncludePublic</code> parameters don't apply for <code>SnapshotType</code> values of <code>manual</code> or <code>automated</code>. The <code>IncludePublic</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>shared</code>. The <code>IncludeShared</code> parameter doesn't apply when <code>SnapshotType</code> is set to <code>public</code>.</p>",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies one or more DB snapshots to describe.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance Amazon Resource Names (ARNs).</p> </li> <li> <p> <code>db-snapshot-id</code> - Accepts DB snapshot identifiers.</p> </li> <li> <p> <code>dbi-resource-id</code> - Accepts identifiers of source DB instances.</p> </li> <li> <p> <code>snapshot-type</code> - Accepts types of DB snapshots.</p> </li> <li> <p> <code>engine</code> - Accepts names of database engines.</p> </li> </ul>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeDBSnapshots</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      IncludeShared: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether to include shared manual DB cluster snapshots from other Amazon Web Services accounts that this Amazon Web Services account has been given permission to copy or restore. By default, these snapshots are not included.</p> <p>You can give an Amazon Web Services account permission to restore a manual DB snapshot from another Amazon Web Services account by using the <code>ModifyDBSnapshotAttribute</code> API action.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
      IncludePublic: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether to include manual DB cluster snapshots that are public and can be copied or restored by any Amazon Web Services account. By default, the public snapshots are not included.</p> <p>You can share a manual DB snapshot as public by using the <a>ModifyDBSnapshotAttribute</a> API.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
      DbiResourceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A specific DB resource ID to describe.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeDBSnapshotsMessageSchema = v.InferOutput<
  typeof DescribeDBSnapshotsMessageSchema
>

export const DescribeDBSubnetGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      DBSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the DB subnet group to return details for.')),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous DescribeDBSubnetGroups request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeDBSubnetGroupsMessageSchema = v.InferOutput<
  typeof DescribeDBSubnetGroupsMessageSchema
>

export const DescribeEngineDefaultClusterParametersMessageSchema = v.pipe(
  v.object({
    DBParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the DB cluster parameter group family to return engine parameter information for.',
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
    ),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous <code>DescribeEngineDefaultClusterParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeEngineDefaultClusterParametersMessageSchema = v.InferOutput<
  typeof DescribeEngineDefaultClusterParametersMessageSchema
>

export const DescribeEngineDefaultParametersMessageSchema = v.pipe(
  v.object({
    DBParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB parameter group family.</p> <p>Valid Values:</p> <ul> <li> <p> <code>aurora-mysql5.7</code> </p> </li> <li> <p> <code>aurora-mysql8.0</code> </p> </li> <li> <p> <code>aurora-postgresql10</code> </p> </li> <li> <p> <code>aurora-postgresql11</code> </p> </li> <li> <p> <code>aurora-postgresql12</code> </p> </li> <li> <p> <code>aurora-postgresql13</code> </p> </li> <li> <p> <code>aurora-postgresql14</code> </p> </li> <li> <p> <code>custom-oracle-ee-19</code> </p> </li> <li> <p> <code>mariadb10.2</code> </p> </li> <li> <p> <code>mariadb10.3</code> </p> </li> <li> <p> <code>mariadb10.4</code> </p> </li> <li> <p> <code>mariadb10.5</code> </p> </li> <li> <p> <code>mariadb10.6</code> </p> </li> <li> <p> <code>mysql5.7</code> </p> </li> <li> <p> <code>mysql8.0</code> </p> </li> <li> <p> <code>oracle-ee-19</code> </p> </li> <li> <p> <code>oracle-ee-cdb-19</code> </p> </li> <li> <p> <code>oracle-ee-cdb-21</code> </p> </li> <li> <p> <code>oracle-se2-19</code> </p> </li> <li> <p> <code>oracle-se2-cdb-19</code> </p> </li> <li> <p> <code>oracle-se2-cdb-21</code> </p> </li> <li> <p> <code>postgres10</code> </p> </li> <li> <p> <code>postgres11</code> </p> </li> <li> <p> <code>postgres12</code> </p> </li> <li> <p> <code>postgres13</code> </p> </li> <li> <p> <code>postgres14</code> </p> </li> <li> <p> <code>sqlserver-ee-11.0</code> </p> </li> <li> <p> <code>sqlserver-ee-12.0</code> </p> </li> <li> <p> <code>sqlserver-ee-13.0</code> </p> </li> <li> <p> <code>sqlserver-ee-14.0</code> </p> </li> <li> <p> <code>sqlserver-ee-15.0</code> </p> </li> <li> <p> <code>sqlserver-ex-11.0</code> </p> </li> <li> <p> <code>sqlserver-ex-12.0</code> </p> </li> <li> <p> <code>sqlserver-ex-13.0</code> </p> </li> <li> <p> <code>sqlserver-ex-14.0</code> </p> </li> <li> <p> <code>sqlserver-ex-15.0</code> </p> </li> <li> <p> <code>sqlserver-se-11.0</code> </p> </li> <li> <p> <code>sqlserver-se-12.0</code> </p> </li> <li> <p> <code>sqlserver-se-13.0</code> </p> </li> <li> <p> <code>sqlserver-se-14.0</code> </p> </li> <li> <p> <code>sqlserver-se-15.0</code> </p> </li> <li> <p> <code>sqlserver-web-11.0</code> </p> </li> <li> <p> <code>sqlserver-web-12.0</code> </p> </li> <li> <p> <code>sqlserver-web-13.0</code> </p> </li> <li> <p> <code>sqlserver-web-14.0</code> </p> </li> <li> <p> <code>sqlserver-web-15.0</code> </p> </li> </ul>',
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
    ),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous <code>DescribeEngineDefaultParameters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeEngineDefaultParametersMessageSchema = v.InferOutput<
  typeof DescribeEngineDefaultParametersMessageSchema
>

export const DescribeEventCategoriesMessageSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of source that is generating the events. For RDS Proxy events, specify <code>db-proxy</code>.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> | <code>db-proxy</code> </p>',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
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
            'The name of the RDS event notification subscription you want to describe.',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code> .',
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
            "<p>The identifier of the event source for which events are returned. If not specified, then all sources are included in the response.</p> <p>Constraints:</p> <ul> <li> <p>If <code>SourceIdentifier</code> is supplied, <code>SourceType</code> must also be provided.</p> </li> <li> <p>If the source type is a DB instance, a <code>DBInstanceIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster, a <code>DBClusterIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB parameter group, a <code>DBParameterGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB security group, a <code>DBSecurityGroupName</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB snapshot, a <code>DBSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is a DB cluster snapshot, a <code>DBClusterSnapshotIdentifier</code> value must be supplied.</p> </li> <li> <p>If the source type is an RDS Proxy, a <code>DBProxyName</code> value must be supplied.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
          ),
        ),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The event source to retrieve events for. If no value is specified, all events are returned.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: 2009-07-08T18:00Z</p>',
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('<p>The number of minutes to retrieve events for.</p> <p>Default: 60</p>'),
        ),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of event categories that trigger notifications for a event notification subscription.',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous DescribeEvents request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventsMessageSchema = v.InferOutput<typeof DescribeEventsMessageSchema>

export const DescribeExportTasksMessageSchema = v.partial(
  v.object({
    ExportTaskIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the snapshot or cluster export task to be described.'),
      ),
    ]),
    SourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the snapshot or cluster exported to Amazon S3.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters specify one or more snapshot or cluster exports to describe. The filters are specified as name-value pairs that define what to include in the output. Filter names and values are case-sensitive.</p> <p>Supported filters include the following:</p> <ul> <li> <p> <code>export-task-identifier</code> - An identifier for the snapshot or cluster export task.</p> </li> <li> <p> <code>s3-bucket</code> - The Amazon S3 bucket the data is exported to.</p> </li> <li> <p> <code>source-arn</code> - The Amazon Resource Name (ARN) of the snapshot or cluster exported to Amazon S3.</p> </li> <li> <p> <code>status</code> - The status of the export task. Must be lowercase. Valid statuses are the following:</p> <ul> <li> <p> <code>canceled</code> </p> </li> <li> <p> <code>canceling</code> </p> </li> <li> <p> <code>complete</code> </p> </li> <li> <p> <code>failed</code> </p> </li> <li> <p> <code>in_progress</code> </p> </li> <li> <p> <code>starting</code> </p> </li> </ul> </li> </ul>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeExportTasks</code> request. If you specify this parameter, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      MaxRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified value, a pagination token called a marker is included in the response. You can use the marker in a later <code>DescribeExportTasks</code> request to retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    SourceType: v.intersect([
      ExportSourceTypeSchema,
      v.pipe(v.any(), v.description('The type of source for the export.')),
    ]),
  }),
)

export type DescribeExportTasksMessageSchema = v.InferOutput<
  typeof DescribeExportTasksMessageSchema
>

export const DescribeGlobalClustersMessageSchema = v.partial(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The user-supplied DB cluster identifier. If this parameter is specified, information from only the specific DB cluster is returned. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match an existing DBClusterIdentifier.</p> </li> </ul>",
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeGlobalClusters</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeGlobalClustersMessageSchema = v.InferOutput<
  typeof DescribeGlobalClustersMessageSchema
>

export const DescribeOptionGroupOptionsMessageSchema = v.pipe(
  v.object({
    EngineName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A required parameter. Options available for the given engine name are described.</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        ),
      ),
    ]),
    MajorEngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'If specified, filters the results to include only options for the specified major engine version.',
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
    ),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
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
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeOptionGroupOptionsMessageSchema = v.InferOutput<
  typeof DescribeOptionGroupOptionsMessageSchema
>

export const DescribeOptionGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      OptionGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the option group to describe. Can't be supplied together with EngineName or MajorEngineVersion.",
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous DescribeOptionGroups request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      EngineName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters the list of option groups to only include groups associated with a specific database engine.</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
          ),
        ),
      ]),
      MajorEngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of option groups to only include groups associated with a specific database engine version. If specified, then EngineName must also be specified.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeOptionGroupsMessageSchema = v.InferOutput<
  typeof DescribeOptionGroupsMessageSchema
>

export const DescribeOrderableDBInstanceOptionsMessageSchema = v.pipe(
  v.object({
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the engine to retrieve DB instance options for.</p> <p>Valid Values:</p> <ul> <li> <p> <code>aurora-mysql</code> </p> </li> <li> <p> <code>aurora-postgresql</code> </p> </li> <li> <p> <code>custom-oracle-ee</code> </p> </li> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>',
        ),
      ),
    ]),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine version filter value. Specify this parameter to show only the available offerings matching the specified engine version.',
          ),
        ),
      ]),
    ),
    DBInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB instance class filter value. Specify this parameter to show only the available offerings matching the specified DB instance class.',
          ),
        ),
      ]),
    ),
    LicenseModel: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The license model filter value. Specify this parameter to show only the available offerings matching the specified license model.</p> <p>RDS Custom supports only the BYOL licensing model.</p>',
          ),
        ),
      ]),
    ),
    AvailabilityZoneGroup: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Availability Zone group associated with a Local Zone. Specify this parameter to retrieve available offerings for the Local Zones in the group.</p> <p>Omit this parameter to show the available offerings in the specified Amazon Web Services Region.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    Vpc: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to show only VPC or non-VPC offerings. RDS Custom supports only VPC offerings.</p> <p>RDS Custom supports only VPC offerings. If you describe non-VPC offerings for RDS Custom, the output shows VPC offerings.</p>',
          ),
        ),
      ]),
    ),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
    ),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 10000.</p>',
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
            'An optional pagination token provided by a previous DescribeOrderableDBInstanceOptions request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeOrderableDBInstanceOptionsMessageSchema = v.InferOutput<
  typeof DescribeOrderableDBInstanceOptionsMessageSchema
>

export const DescribePendingMaintenanceActionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ResourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of a resource to return pending maintenance actions for.'),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filter that specifies one or more resources to return pending maintenance actions for.</p> <p>Supported filters:</p> <ul> <li> <p> <code>db-cluster-id</code> - Accepts DB cluster identifiers and DB cluster Amazon Resource Names (ARNs). The results list only includes pending maintenance actions for the DB clusters identified by these ARNs.</p> </li> <li> <p> <code>db-instance-id</code> - Accepts DB instance identifiers and DB instance ARNs. The results list only includes pending maintenance actions for the DB instances identified by these ARNs.</p> </li> </ul>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribePendingMaintenanceActions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to a number of records specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribePendingMaintenanceActionsMessageSchema = v.InferOutput<
  typeof DescribePendingMaintenanceActionsMessageSchema
>

export const DescribeReservedDBInstancesMessageSchema = v.pipe(
  v.partial(
    v.object({
      ReservedDBInstanceId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reserved DB instance identifier filter value. Specify this parameter to show only the reservation that matches the specified reservation ID.',
          ),
        ),
      ]),
      ReservedDBInstancesOfferingId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The offering identifier filter value. Specify this parameter to show only purchased reservations matching the specified offering identifier.',
          ),
        ),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB instance class filter value. Specify this parameter to show only those reservations matching the specified DB instances class.',
          ),
        ),
      ]),
      Duration: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The duration filter value, specified in years or seconds. Specify this parameter to show only reservations for this duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
          ),
        ),
      ]),
      ProductDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The product description filter value. Specify this parameter to show only those reservations matching the specified product description.',
          ),
        ),
      ]),
      OfferingType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The offering type filter value. Specify this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid Values: <code>"Partial Upfront" | "All Upfront" | "No Upfront" </code> </p>',
          ),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to show only those reservations that support Multi-AZ.',
          ),
        ),
      ]),
      LeaseId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The lease identifier filter value. Specify this parameter to show only the reservation that matches the specified lease ID.</p> <note> <p>Amazon Web Services Support might request the lease ID for an issue related to a reserved DB instance.</p> </note>',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReservedDBInstancesMessageSchema = v.InferOutput<
  typeof DescribeReservedDBInstancesMessageSchema
>

export const DescribeReservedDBInstancesOfferingsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ReservedDBInstancesOfferingId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The offering identifier filter value. Specify this parameter to show only the available offering that matches the specified reservation identifier.</p> <p>Example: <code>438012d3-4052-4cc7-b2e3-8d3372e0e706</code> </p>',
          ),
        ),
      ]),
      DBInstanceClass: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DB instance class filter value. Specify this parameter to show only the available offerings matching the specified DB instance class.',
          ),
        ),
      ]),
      Duration: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Duration filter value, specified in years or seconds. Specify this parameter to show only reservations for this duration.</p> <p>Valid Values: <code>1 | 3 | 31536000 | 94608000</code> </p>',
          ),
        ),
      ]),
      ProductDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Product description filter value. Specify this parameter to show only the available offerings that contain the specified product description.</p> <note> <p>The results show offerings that partially match the filter value.</p> </note>',
          ),
        ),
      ]),
      OfferingType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The offering type filter value. Specify this parameter to show only the available offerings matching the specified offering type.</p> <p>Valid Values: <code>"Partial Upfront" | "All Upfront" | "No Upfront" </code> </p>',
          ),
        ),
      ]),
      MultiAZ: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to show only those reservations that support Multi-AZ.',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more than the <code>MaxRecords</code> value is available, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReservedDBInstancesOfferingsMessageSchema = v.InferOutput<
  typeof DescribeReservedDBInstancesOfferingsMessageSchema
>

export const DescribeSourceRegionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      RegionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The source Amazon Web Services Region name. For example, <code>us-east-1</code>.</p> <p>Constraints:</p> <ul> <li> <p>Must specify a valid Amazon Web Services Region name.</p> </li> </ul>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so you can retrieve the remaining results.</p> <p>Default: 100</p> <p>Constraints: Minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeSourceRegions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by <code>MaxRecords</code>.',
          ),
        ),
      ]),
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeSourceRegionsMessageSchema = v.InferOutput<
  typeof DescribeSourceRegionsMessageSchema
>

export const DescribeValidDBInstanceModificationsMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The customer identifier or the ARN of your DB instance.')),
    ]),
  }),
  v.description('<p/>'),
)

export type DescribeValidDBInstanceModificationsMessageSchema = v.InferOutput<
  typeof DescribeValidDBInstanceModificationsMessageSchema
>

export const DownloadDBLogFilePortionMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The customer-assigned name of the DB instance that contains the log files you want to list.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
        ),
      ),
    ]),
    LogFileName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the log file to be downloaded.')),
    ]),
    Marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token provided in the previous request or "0". If the Marker parameter is specified the response includes only records beyond the marker until the end of the file or up to NumberOfLines.',
          ),
        ),
      ]),
    ),
    NumberOfLines: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of lines to download. If the number of lines specified results in a file over 1 MB in size, the file is truncated at 1 MB in size.</p> <p>If the NumberOfLines parameter is specified, then the block of lines returned can be from the beginning or the end of the log file, depending on the value of the Marker parameter.</p> <ul> <li> <p>If neither Marker or NumberOfLines are specified, the entire log file is returned up to a maximum of 10000 lines, starting with the most recent log entries first.</p> </li> <li> <p>If NumberOfLines is specified and Marker isn\'t specified, then the most recent lines from the end of the log file are returned.</p> </li> <li> <p>If Marker is specified as "0", then the specified number of lines from the beginning of the log file are returned.</p> </li> <li> <p>You can download the log file in blocks of lines by specifying the size of the block using the NumberOfLines parameter, and by specifying a value of "0" for the Marker parameter in your first request. Include the Marker value returned in the response as the Marker value for the next request, continuing until the AdditionalDataPending response element returns false.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DownloadDBLogFilePortionMessageSchema = v.InferOutput<
  typeof DownloadDBLogFilePortionMessageSchema
>

export const FailoverDBClusterMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A DB cluster identifier to force a failover for. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>",
        ),
      ),
    ]),
    TargetDBInstanceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB instance to promote to the primary DB instance.</p> <p>Specify the DB instance identifier for an Aurora Replica or a Multi-AZ readable standby in the DB cluster, for example <code>mydbcluster-replica1</code>.</p> <p>This setting isn't supported for RDS for MySQL Multi-AZ DB clusters.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type FailoverDBClusterMessageSchema = v.InferOutput<typeof FailoverDBClusterMessageSchema>

export const GlobalClusterIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type GlobalClusterIdentifierSchema = v.InferOutput<typeof GlobalClusterIdentifierSchema>

export const FailoverGlobalClusterMessageSchema = v.object({
  GlobalClusterIdentifier: v.intersect([
    GlobalClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Identifier of the Aurora global database (<a>GlobalCluster</a>) that should be failed over. The identifier is the unique key assigned by the user when the Aurora global database was created. In other words, it's the name of the Aurora global database that you want to fail over.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing <a>GlobalCluster</a> (Aurora global database).</p> </li> </ul>",
      ),
    ),
  ]),
  TargetDbClusterIdentifier: v.intersect([
    DBClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'Identifier of the secondary Aurora DB cluster that you want to promote to primary for the Aurora global database (<a>GlobalCluster</a>.) Use the Amazon Resource Name (ARN) for the identifier so that Aurora can locate the cluster in its Amazon Web Services Region.',
      ),
    ),
  ]),
})

export type FailoverGlobalClusterMessageSchema = v.InferOutput<
  typeof FailoverGlobalClusterMessageSchema
>

export const KeyListSchema = v.array(StringSchema)

export type KeyListSchema = v.InferOutput<typeof KeyListSchema>

export const ListTagsForResourceMessageSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon RDS resource with tags to be listed. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an ARN for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.',
        ),
      ),
    ]),
    Filters: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(v.any(), v.description("This parameter isn't currently supported.")),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ListTagsForResourceMessageSchema = v.InferOutput<
  typeof ListTagsForResourceMessageSchema
>

export const ModifyActivityStreamRequestSchema = v.partial(
  v.object({
    ResourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the RDS for Oracle or Microsoft SQL Server DB instance. For example, <code>arn:aws:rds:us-east-1:12345667890:instance:my-orcl-db</code>.',
        ),
      ),
    ]),
    AuditPolicyState: v.intersect([
      AuditPolicyStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The audit policy state. When a policy is unlocked, it is read/write. When it is locked, it is read-only. You can edit your audit policy only when the activity stream is unlocked or stopped.',
        ),
      ),
    ]),
  }),
)

export type ModifyActivityStreamRequestSchema = v.InferOutput<
  typeof ModifyActivityStreamRequestSchema
>

export const ModifyCertificatesMessageSchema = v.partial(
  v.object({
    CertificateIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The new default certificate identifier to override the current one with.</p> <p>To determine the valid values, use the <code>describe-certificates</code> CLI command or the <code>DescribeCertificates</code> API operation.</p>',
        ),
      ),
    ]),
    RemoveCustomerOverride: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether to remove the override for the default certificate. If the override is removed, the default certificate is the system default.',
        ),
      ),
    ]),
  }),
)

export type ModifyCertificatesMessageSchema = v.InferOutput<typeof ModifyCertificatesMessageSchema>

export const ModifyCurrentDBClusterCapacityMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The DB cluster identifier for the cluster being modified. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB cluster.</p> </li> </ul>",
      ),
    ),
  ]),
  Capacity: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB cluster capacity.</p> <p>When you change the capacity of a paused Aurora Serverless v1 DB cluster, it automatically resumes.</p> <p>Constraints:</p> <ul> <li> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> </li> <li> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  SecondsBeforeTimeout: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 10 and 600 seconds.</p>',
        ),
      ),
    ]),
  ),
  TimeoutAction: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code>, the default, sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code> ignores the capacity change if a scaling point isn't found in the timeout period.</p>",
        ),
      ),
    ]),
  ),
})

export type ModifyCurrentDBClusterCapacityMessageSchema = v.InferOutput<
  typeof ModifyCurrentDBClusterCapacityMessageSchema
>

export const ModifyCustomDBEngineVersionMessageSchema = v.object({
  Engine: v.intersect([
    CustomEngineNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB engine. The only supported values are <code>custom-oracle-ee</code> and <code>custom-oracle-ee-cdb</code>.',
      ),
    ),
  ]),
  EngineVersion: v.intersect([
    CustomEngineVersionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The custom engine version (CEV) that you want to modify. This option is required for RDS Custom for Oracle, but optional for Amazon RDS. The combination of <code>Engine</code> and <code>EngineVersion</code> is unique per customer per Amazon Web Services Region.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('An optional description of your CEV.')),
    ]),
  ),
  Status: v.optional(
    v.intersect([
      CustomEngineVersionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The availability status to be assigned to the CEV. Valid values are as follows:</p> <dl> <dt>available</dt> <dd> <p>You can use this CEV to create a new RDS Custom DB instance.</p> </dd> <dt>inactive</dt> <dd> <p>You can create a new RDS Custom instance by restoring a DB snapshot with this CEV. You can't patch or create new instances with this CEV.</p> </dd> </dl> <p>You can change any status to any status. A typical reason to change status is to prevent the accidental use of a CEV, or to make a deprecated CEV eligible for use again. For example, you might change the status of your CEV from <code>available</code> to <code>inactive</code>, and from <code>inactive</code> back to <code>available</code>. To change the availability status of the CEV, it must not currently be in use by an RDS Custom instance, snapshot, or automated backup.</p>",
        ),
      ),
    ]),
  ),
})

export type ModifyCustomDBEngineVersionMessageSchema = v.InferOutput<
  typeof ModifyCustomDBEngineVersionMessageSchema
>

export const ModifyDBClusterEndpointMessageSchema = v.object({
  DBClusterEndpointIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the endpoint to modify. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
  EndpointType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the endpoint. One of: <code>READER</code>, <code>WRITER</code>, <code>ANY</code>.',
        ),
      ),
    ]),
  ),
  StaticMembers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of DB instance identifiers that are part of the custom endpoint group.',
        ),
      ),
    ]),
  ),
  ExcludedMembers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          "List of DB instance identifiers that aren't part of the custom endpoint group. All other eligible instances are reachable through the custom endpoint. Only relevant if the list of static members is empty.",
        ),
      ),
    ]),
  ),
})

export type ModifyDBClusterEndpointMessageSchema = v.InferOutput<
  typeof ModifyDBClusterEndpointMessageSchema
>

export const ModifyDBClusterMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The DB cluster identifier for the cluster being modified. This parameter isn't case-sensitive.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB cluster.</p> </li> </ul>",
        ),
      ),
    ]),
    NewDBClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The new DB cluster identifier for the DB cluster when renaming a DB cluster. This value is stored as a lowercase string.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
          ),
        ),
      ]),
    ),
    ApplyImmediately: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB cluster. If this parameter is disabled, changes to the DB cluster are applied during the next maintenance window.</p> <p>Most modifications can be applied immediately or during the next scheduled maintenance window. Some modifications, such as turning on deletion protection and changing the master password, are applied immediately—regardless of when you choose to apply them.</p> <p>By default, this parameter is disabled.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    BackupRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days for which automated backups are retained. Specify a minimum value of <code>1</code>.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Default: <code>1</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DBClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the DB cluster parameter group to use for the DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
            '<p>A list of EC2 VPC security groups to associate with this DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
            '<p>The port number on which the DB cluster accepts connections.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Valid Values: <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p>',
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
            '<p>The new password for the master database user.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 8 to 41 characters.</p> </li> <li> <p>Can contain any printable ASCII character except "/", """, or "@".</p> </li> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The option group to associate the DB cluster with.</p> <p>DB clusters are associated with a default option group that can't be modified.</p>",
          ),
        ),
      ]),
    ),
    PreferredBackupWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. To view the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.Backups.BackupWindow"> Backup window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
            '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.Maintenance.html#AdjustingTheMaintenanceWindow.Aurora"> Adjusting the Preferred DB Cluster Maintenance Window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>Days must be one of <code>Mon | Tue | Wed | Thu | Fri | Sat | Sun</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    BacktrackWindow: v.optional(
      v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target backtrack window, in seconds. To disable backtracking, set this value to <code>0</code>.</p> <p>Valid for Cluster Type: Aurora MySQL DB clusters only</p> <p>Default: <code>0</code> </p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    CloudwatchLogsExportConfiguration: v.optional(
      v.intersect([
        CloudwatchLogsExportConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB cluster.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>The following values are valid for each DB engine:</p> <ul> <li> <p>Aurora MySQL - <code>audit | error | general | slowquery</code> </p> </li> <li> <p>Aurora PostgreSQL - <code>postgresql</code> </p> </li> <li> <p>RDS for MySQL - <code>error | general | slowquery</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql | upgrade</code> </p> </li> </ul> <p>For more information about exporting CloudWatch Logs for Amazon RDS, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch"> Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version number of the database engine to which you want to upgrade. Changing this parameter results in an outage. The change is applied during the next maintenance window unless <code>ApplyImmediately</code> is enabled.</p> <p>If the cluster that you\'re modifying has one or more read replicas, all replicas must be running an engine version that\'s the same or later than the version you specify.</p> <p>To list all of the available engine versions for Aurora MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for Aurora PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-postgresql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine postgres --query "DBEngineVersions[].EngineVersion"</code> </p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    AllowMajorVersionUpgrade: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether major version upgrades are allowed.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Constraints:</p> <ul> <li> <p>You must allow major version upgrades when specifying a value for the <code>EngineVersion</code> parameter that is a different major version than the DB cluster's current version.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    DBInstanceParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB parameter group to apply to all instances of the DB cluster.</p> <note> <p>When you apply a parameter group using the <code>DBInstanceParameterGroupName</code> parameter, the DB cluster isn't rebooted automatically. Also, parameter changes are applied immediately rather than during the next maintenance window.</p> </note> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Default: The existing name setting</p> <p>Constraints:</p> <ul> <li> <p>The DB parameter group must be in the same DB parameter group family as this DB cluster.</p> </li> <li> <p>The <code>DBInstanceParameterGroupName</code> parameter is valid in combination with the <code>AllowMajorVersionUpgrade</code> parameter for a major version upgrade only.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Active Directory directory ID to move the DB cluster to. Specify <code>none</code> to remove the cluster from its current domain. The domain must be created prior to this operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/kerberos-authentication.html">Kerberos Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DomainIAMRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    ScalingConfiguration: v.optional(
      v.intersect([
        ScalingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The scaling properties of the DB cluster. You can only modify scaling properties for DB clusters in <code>serverless</code> DB engine mode.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    EnableHttpEndpoint: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable the HTTP endpoint for an Aurora Serverless v1 DB cluster. By default, the HTTP endpoint is disabled.</p> <p>When enabled, the HTTP endpoint provides a connectionless web service API for running SQL queries on the Aurora Serverless v1 DB cluster. You can also query your database from inside the RDS console with the query editor.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to copy all tags from the DB cluster to snapshots of the DB cluster. The default is not to copy them.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    EnableGlobalWriteForwarding: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable this DB cluster to forward write operations to the primary cluster of a global cluster (Aurora global database). By default, write operations are not allowed on Aurora DB clusters that are secondary clusters in an Aurora global database.</p> <p>You can set this value only on Aurora DB clusters that are members of an Aurora global database. With this parameter enabled, a secondary cluster can forward writes to the current primary cluster, and the resulting changes are replicated back to this cluster. For the primary DB cluster of an Aurora global database, this value is used immediately if the primary is demoted by a global cluster API operation, but it does nothing until then.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DBClusterInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of each DB instance in the Multi-AZ DB cluster, for example <code>db.m6gd.xlarge</code>. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines.</p> <p>For the full list of DB instance classes and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html"> DB Instance Class</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    AllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of storage in gibibytes (GiB) to allocate to each DB instance in the Multi-AZ DB cluster.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    StorageType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The storage type to associate with the DB cluster.</p> <p>For information on storage types for Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html#aurora-storage-type">Storage configurations for Amazon Aurora DB clusters</a>. For information on storage types for Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/create-multi-az-db-cluster.html#create-multi-az-db-cluster-settings">Settings for creating Multi-AZ DB clusters</a>.</p> <p>When specified for a Multi-AZ DB cluster, a value for the <code>Iops</code> parameter is required.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Valid Values:</p> <ul> <li> <p>Aurora DB clusters - <code>aurora | aurora-iopt1</code> </p> </li> <li> <p>Multi-AZ DB clusters - <code>io1</code> </p> </li> </ul> <p>Default:</p> <ul> <li> <p>Aurora DB clusters - <code>aurora</code> </p> </li> <li> <p>Multi-AZ DB clusters - <code>io1</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.</p> <p>For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Constraints:</p> <ul> <li> <p>Must be a multiple between .5 and 50 of the storage amount for the DB cluster.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether minor engine upgrades are applied automatically to the DB cluster during the maintenance window. By default, minor engine upgrades are applied automatically.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    MonitoringInterval: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB cluster. To turn off collecting Enhanced Monitoring metrics, specify <code>0</code>.</p> <p>If <code>MonitoringRoleArn</code> is specified, also set <code>MonitoringInterval</code> to a value other than <code>0</code>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Valid Values: <code>0 | 1 | 5 | 10 | 15 | 30 | 60</code> </p> <p>Default: <code>0</code> </p>',
          ),
        ),
      ]),
    ),
    MonitoringRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs. An example is <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.html#USER_Monitoring.OS.IAMRole">To create an IAM role for Amazon RDS Enhanced Monitoring</a> in the <i>Amazon RDS User Guide.</i> </p> <p>If <code>MonitoringInterval</code> is set to a value other than <code>0</code>, supply a <code>MonitoringRoleArn</code> value.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    EnablePerformanceInsights: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to turn on Performance Insights for the DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html"> Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    PerformanceInsightsKMSKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you don't specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p>",
          ),
        ),
      ]),
    ),
    PerformanceInsightsRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days to retain Performance Insights data.</p> <p>Valid for Cluster Type: Multi-AZ DB clusters only</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p> <p>If you specify a retention period that isn't valid, such as <code>94</code>, Amazon RDS issues an error.</p>",
          ),
        ),
      ]),
    ),
    ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB cluster.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters only</p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          ),
        ),
      ]),
    ),
    ManageMasterUserPassword: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>If the DB cluster doesn\'t manage the master user password with Amazon Web Services Secrets Manager, you can turn on this management. In this case, you can\'t specify <code>MasterUserPassword</code>.</p> <p>If the DB cluster already manages the master user password with Amazon Web Services Secrets Manager, and you specify that the master user password is not managed with Amazon Web Services Secrets Manager, then you must specify <code>MasterUserPassword</code>. In this case, RDS deletes the secret and uses the new password for the master user specified by <code>MasterUserPassword</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    RotateMasterUserPassword: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to rotate the secret managed by Amazon Web Services Secrets Manager for the master user password.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB cluster. The secret value contains the updated password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p> <p>Constraints:</p> <ul> <li> <p>You must apply the change immediately when rotating the master user password.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MasterUserSecretKmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if both of the following conditions are met:</p> <ul> <li> <p>The DB cluster doesn't manage the master user password in Amazon Web Services Secrets Manager.</p> <p>If the DB cluster already manages the master user password in Amazon Web Services Secrets Manager, you can't change the KMS key that is used to encrypt the secret.</p> </li> <li> <p>You are turning on <code>ManageMasterUserPassword</code> to manage the master user password in Amazon Web Services Secrets Manager.</p> <p>If you are turning on <code>ManageMasterUserPassword</code> and don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> </li> </ul> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>Valid for Cluster Type: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    EngineMode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DB engine mode of the DB cluster, either <code>provisioned</code> or <code>serverless</code>.</p> <note> <p>The DB engine mode can be modified only from <code>serverless</code> to <code>provisioned</code>.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBCluster.html"> CreateDBCluster</a>.</p> <p>Valid for Cluster Type: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    AllowEngineModeChange: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether engine mode changes from <code>serverless</code> to <code>provisioned</code> are allowed.</p> <p>Valid for Cluster Type: Aurora Serverless v1 DB clusters only</p> <p>Constraints:</p> <ul> <li> <p>You must allow engine mode changes when specifying a different value for the <code>EngineMode</code> parameter from the DB cluster's current engine mode.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    EnableLocalWriteForwarding: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether read replicas can forward write operations to the writer DB instance in the DB cluster. By default, write operations aren't allowed on reader DB instances.</p> <p>Valid for: Aurora DB clusters only</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyDBClusterMessageSchema = v.InferOutput<typeof ModifyDBClusterMessageSchema>

export const ModifyDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the DB cluster parameter group to modify.')),
    ]),
    Parameters: v.intersect([
      ParametersListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of parameters in the DB cluster parameter group to modify.</p> <p>Valid Values (for the application method): <code>immediate | pending-reboot</code> </p> <note> <p>You can use the <code>immediate</code> value with dynamic parameters only. You can use the <code>pending-reboot</code> value for both dynamic and static parameters.</p> <p>When the application method is <code>immediate</code>, changes to dynamic parameters are applied immediately to the DB clusters associated with the parameter group. When the application method is <code>pending-reboot</code>, changes to dynamic and static parameters are applied after a reboot without failover to the DB clusters associated with the parameter group.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type ModifyDBClusterParameterGroupMessageSchema = v.InferOutput<
  typeof ModifyDBClusterParameterGroupMessageSchema
>

export const ModifyDBClusterSnapshotAttributeMessageSchema = v.pipe(
  v.object({
    DBClusterSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the DB cluster snapshot to modify the attributes for.'),
      ),
    ]),
    AttributeName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB cluster snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot, set this value to <code>restore</code>.</p> <note> <p>To view the list of attributes available to modify, use the <a>DescribeDBClusterSnapshotAttributes</a> API operation.</p> </note>',
        ),
      ),
    ]),
    ValuesToAdd: v.optional(
      v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of DB cluster snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon Web Services account IDs, or <code>all</code> to make the manual DB cluster snapshot restorable by any Amazon Web Services account. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts.</p>",
          ),
        ),
      ]),
    ),
    ValuesToRemove: v.optional(
      v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of DB cluster snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual DB cluster snapshot, set this list to include one or more Amazon Web Services account identifiers, or <code>all</code> to remove authorization for any Amazon Web Services account to copy or restore the DB cluster snapshot. If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore a manual DB cluster snapshot.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyDBClusterSnapshotAttributeMessageSchema = v.InferOutput<
  typeof ModifyDBClusterSnapshotAttributeMessageSchema
>

export const ModifyDBInstanceMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of DB instance to modify. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB instance.</p> </li> </ul>',
        ),
      ),
    ]),
    AllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new amount of storage in gibibytes (GiB) to allocate for the DB instance.</p> <p>For RDS for MariaDB, RDS for MySQL, RDS for Oracle, and RDS for PostgreSQL, the value supplied must be at least 10% greater than the current value. Values that are not at least 10% greater than the existing value are rounded up so that they are 10% greater than the current value.</p> <p>For the valid values for allocated storage for each engine, see <code>CreateDBInstance</code>.</p>',
          ),
        ),
      ]),
    ),
    DBInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new compute and memory capacity of the DB instance, for example <code>db.m4.large</code>. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.DBInstanceClass.html">Aurora DB instance classes</a> in the <i>Amazon Aurora User Guide</i>. For RDS Custom, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-reqs-limits.html#custom-reqs-limits.instances">DB instance class support for RDS Custom for Oracle</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-reqs-limits-MS.html#custom-reqs-limits.instancesMS"> DB instance class support for RDS Custom for SQL Server</a>.</p> <p>If you modify the DB instance class, an outage occurs during the change. The change is applied during the next maintenance window, unless you specify <code>ApplyImmediately</code> in your request. </p> <p>Default: Uses existing setting</p>',
          ),
        ),
      ]),
    ),
    DBSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new DB subnet group for the DB instance. You can use this parameter to move your DB instance to a different VPC. If your DB instance isn\'t in a VPC, you can also use this parameter to move your DB instance into a VPC. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html#USER_VPC.Non-VPC2VPC">Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Changing the subnet group causes an outage during the change. The change is applied during the next maintenance window, unless you enable <code>ApplyImmediately</code>.</p> <p>This parameter doesn\'t apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing DB subnet group.</p> </li> </ul> <p>Example: <code>mydbsubnetgroup</code> </p>',
          ),
        ),
      ]),
    ),
    DBSecurityGroups: v.optional(
      v.intersect([
        DBSecurityGroupNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of DB security groups to authorize on this DB instance. Changing this setting doesn't result in an outage and the change is asynchronously applied as soon as possible.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing DB security groups.</p> </li> </ul>",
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
            "<p>A list of Amazon EC2 VPC security groups to associate with this DB instance. This change is asynchronously applied as soon as possible.</p> <p>This setting doesn't apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (The associated list of EC2 VPC security groups is managed by the DB cluster. For more information, see <code>ModifyDBCluster</code>.)</p> </li> <li> <p>RDS Custom</p> </li> </ul> <p>Constraints:</p> <ul> <li> <p>If supplied, must match existing VPC security group IDs.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    ApplyImmediately: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the modifications in this request and any pending modifications are asynchronously applied as soon as possible, regardless of the <code>PreferredMaintenanceWindow</code> setting for the DB instance. By default, this parameter is disabled.</p> <p>If this parameter is disabled, changes to the DB instance are applied during the next maintenance window. Some parameter changes can cause an outage and are applied on the next call to <a>RebootDBInstance</a>, or the next failure reboot. Review the table of parameters in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.DBInstance.Modifying.html">Modifying a DB Instance</a> in the <i>Amazon RDS User Guide</i> to see the impact of enabling or disabling <code>ApplyImmediately</code> for each modified parameter and to determine when the changes are applied.</p>',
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
            '<p>The new password for the master user.</p> <p>Changing this parameter doesn\'t result in an outage and the change is asynchronously applied as soon as possible. Between the time of the request and the completion of the request, the <code>MasterUserPassword</code> element exists in the <code>PendingModifiedValues</code> element of the operation response.</p> <note> <p>Amazon RDS API operations never return the password, so this action provides a way to regain access to a primary instance user if the password is lost. This includes restoring privileges that might have been accidentally revoked.</p> </note> <p>This setting doesn\'t apply to the following DB instances:</p> <ul> <li> <p>Amazon Aurora (The password for the master user is managed by the DB cluster. For more information, see <code>ModifyDBCluster</code>.)</p> </li> <li> <p>RDS Custom</p> </li> </ul> <p>Default: Uses existing setting</p> <p>Constraints:</p> <ul> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> <li> <p>Can include any printable ASCII character except "/", """, or "@".</p> </li> </ul> <p>Length Constraints:</p> <ul> <li> <p>RDS for MariaDB - Must contain from 8 to 41 characters.</p> </li> <li> <p>RDS for Microsoft SQL Server - Must contain from 8 to 128 characters.</p> </li> <li> <p>RDS for MySQL - Must contain from 8 to 41 characters.</p> </li> <li> <p>RDS for Oracle - Must contain from 8 to 30 characters.</p> </li> <li> <p>RDS for PostgreSQL - Must contain from 8 to 128 characters.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DBParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB parameter group to apply to the DB instance.</p> <p>Changing this setting doesn't result in an outage. The parameter group name itself is changed immediately, but the actual parameter changes are not applied until you reboot the instance without failover. In this case, the DB instance isn't rebooted automatically, and the parameter changes aren't applied during the next maintenance window. However, if you modify dynamic parameters in the newly associated DB parameter group, these changes are applied immediately without a reboot.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Default: Uses existing setting</p> <p>Constraints:</p> <ul> <li> <p>Must be in the same DB parameter group family as the DB instance.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    BackupRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days to retain automated backups. Setting this parameter to a positive number enables backups. Setting this parameter to 0 disables automated backups.</p> <note> <p>Enabling and disabling backups can result in a brief I/O suspension that lasts from a few seconds to a few minutes, depending on the size and class of your DB instance.</p> </note> <p>These changes are applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request. If you change the parameter from one non-zero value to another non-zero value, the change is asynchronously applied as soon as possible.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. The retention period for automated backups is managed by the DB cluster. For more information, see <code>ModifyDBCluster</code>.</p> <p>Default: Uses existing setting</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35.</p> </li> <li> <p>Can't be set to 0 if the DB instance is a source to read replicas.</p> </li> <li> <p>Can't be set to 0 for an RDS Custom for Oracle DB instance.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    PreferredBackupWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The daily time range during which automated backups are created if automated backups are enabled, as determined by the <code>BackupRetentionPeriod</code> parameter. Changing this parameter doesn\'t result in an outage and the change is asynchronously applied as soon as possible. The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Backup window</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to Amazon Aurora DB instances. The daily time range for creating automated backups is managed by the DB cluster. For more information, see <code>ModifyDBCluster</code>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
            '<p>The weekly time range during which system maintenance can occur, which might result in an outage. Changing this parameter doesn\'t result in an outage, except in the following situation, and the change is asynchronously applied as soon as possible. If there are pending actions that cause a reboot, and the maintenance window is changed to include the current time, then changing this parameter causes a reboot of the DB instance. If you change this window to the current time, there must be at least 30 minutes between the current time and end of the window to ensure pending changes are applied.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html#Concepts.DBMaintenance">Amazon RDS Maintenance Window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Default: Uses existing setting</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>The day values must be <code>mon | tue | wed | thu | fri | sat | sun</code>. </p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred backup window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MultiAZ: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the DB instance is a Multi-AZ deployment. Changing this parameter doesn't result in an outage. The change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The version number of the database engine to upgrade to. Changing this parameter results in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request.</p> <p>For major version upgrades, if a nondefault DB parameter group is currently in use, a new DB parameter group in the DB parameter group family for the new engine version must be specified. The new DB parameter group can be the default for that DB parameter group family.</p> <p>If you specify only a major version, Amazon RDS updates the DB instance to the default minor version if the current minor version is lower. For information about valid engine versions, see <code>CreateDBInstance</code>, or call <code>DescribeDBEngineVersions</code>.</p> <p>If the instance that you're modifying is acting as a read replica, the engine version that you specify must be the same or higher than the version that the source DB instance or cluster is running.</p> <p>In RDS Custom for Oracle, this parameter is supported for read replicas only if they are in the <code>PATCH_DB_FAILURE</code> lifecycle.</p>",
          ),
        ),
      ]),
    ),
    AllowMajorVersionUpgrade: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether major version upgrades are allowed. Changing this parameter doesn't result in an outage and the change is asynchronously applied as soon as possible.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>Major version upgrades must be allowed when specifying a value for the <code>EngineVersion</code> parameter that's a different major version than the DB instance's current version.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether minor version upgrades are applied automatically to the DB instance during the maintenance window. An outage occurs when all the following conditions are met:</p> <ul> <li> <p>The automatic upgrade is enabled for the maintenance window.</p> </li> <li> <p>A newer minor version is available.</p> </li> <li> <p>RDS has enabled automatic patching for the engine version.</p> </li> </ul> <p>If any of the preceding conditions isn't met, Amazon RDS applies the change as soon as possible and doesn't cause an outage.</p> <p>For an RDS Custom DB instance, don't enable this setting. Otherwise, the operation returns an error.</p>",
          ),
        ),
      ]),
    ),
    LicenseModel: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The license model for the DB instance.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p> <p>Valid Values:</p> <ul> <li> <p>RDS for MariaDB - <code>general-public-license</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>license-included</code> </p> </li> <li> <p>RDS for MySQL - <code>general-public-license</code> </p> </li> <li> <p>RDS for Oracle - <code>bring-your-own-license | license-included</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>postgresql-license</code> </p> </li> </ul>",
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The new Provisioned IOPS (I/O operations per second) value for the RDS instance.</p> <p>Changing this setting doesn't result in an outage and the change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request. If you are migrating from Provisioned IOPS to standard storage, set this value to 0. The DB instance will require a reboot for the change in storage type to take effect.</p> <p>If you choose to migrate your DB instance from using standard storage to using Provisioned IOPS, or from using Provisioned IOPS to using standard storage, the process can take time. The duration of the migration depends on several factors such as database load, storage size, storage type (standard or Provisioned IOPS), amount of IOPS provisioned (if any), and the number of prior scale storage operations. Typical migration times are under 24 hours, but the process can take up to several days in some cases. During the migration, the DB instance is available for use, but might experience performance degradation. While the migration takes place, nightly backups for the instance are suspended. No other Amazon RDS operations can take place for the instance, including modifying the instance, rebooting the instance, deleting the instance, creating a read replica for the instance, and creating a DB snapshot of the instance.</p> <p>Constraints:</p> <ul> <li> <p>For RDS for MariaDB, RDS for MySQL, RDS for Oracle, and RDS for PostgreSQL - The value supplied must be at least 10% greater than the current value. Values that are not at least 10% greater than the existing value are rounded up so that they are 10% greater than the current value.</p> </li> </ul> <p>Default: Uses existing setting</p>",
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The option group to associate the DB instance with.</p> <p>Changing this parameter doesn't result in an outage, with one exception. If the parameter change results in an option group that enables OEM, it can cause a brief period, lasting less than a second, during which new connections are rejected but existing connections aren't interrupted.</p> <p>The change is applied during the next maintenance window unless the <code>ApplyImmediately</code> parameter is enabled for this request.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group, and that option group can't be removed from a DB instance after it is associated with a DB instance.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    NewDBInstanceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The new identifier for the DB instance when renaming a DB instance. When you change the DB instance identifier, an instance reboot occurs immediately if you enable <code>ApplyImmediately</code>, or will occur during the next maintenance window if you disable <code>ApplyImmediately</code>. This value is stored as a lowercase string.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>",
          ),
        ),
      ]),
    ),
    StorageType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The storage type to associate with the DB instance.</p> <p>If you specify Provisioned IOPS (<code>io1</code>), you must also include a value for the <code>Iops</code> parameter.</p> <p>If you choose to migrate your DB instance from using standard storage to using Provisioned IOPS, or from using Provisioned IOPS to using standard storage, the process can take time. The duration of the migration depends on several factors such as database load, storage size, storage type (standard or Provisioned IOPS), amount of IOPS provisioned (if any), and the number of prior scale storage operations. Typical migration times are under 24 hours, but the process can take up to several days in some cases. During the migration, the DB instance is available for use, but might experience performance degradation. While the migration takes place, nightly backups for the instance are suspended. No other Amazon RDS operations can take place for the instance, including modifying the instance, rebooting the instance, deleting the instance, creating a read replica for the instance, and creating a DB snapshot of the instance.</p> <p>Valid Values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>Default: <code>io1</code>, if the <code>Iops</code> parameter is specified. Otherwise, <code>gp2</code>.</p>',
          ),
        ),
      ]),
    ),
    TdeCredentialArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    TdeCredentialPassword: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The password for the given ARN from the key store in order to access the device.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    CACertificateIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The CA certificate identifier to use for the DB instance\'s server certificate.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Active Directory directory ID to move the DB instance to. Specify <code>none</code> to remove the instance from its current domain. You must create the domain before this operation. Currently, you can create only MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          ),
        ),
      ]),
    ),
    DomainFqdn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          ),
        ),
      ]),
    ),
    DomainOu: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          ),
        ),
      ]),
    ),
    DomainAuthSecretArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>',
          ),
        ),
      ]),
    ),
    DomainDnsIps: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
          ),
        ),
      ]),
    ),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether to copy all tags from the DB instance to snapshots of the DB instance. By default, tags aren't copied.</p> <p>This setting doesn't apply to Amazon Aurora DB instances. Copying tags to snapshots is managed by the DB cluster. Setting this value for an Aurora DB instance has no effect on the DB cluster setting. For more information, see <code>ModifyDBCluster</code>.</p>",
          ),
        ),
      ]),
    ),
    MonitoringInterval: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collection of Enhanced Monitoring metrics, specify <code>0</code>.</p> <p>If <code>MonitoringRoleArn</code> is specified, set <code>MonitoringInterval</code> to a value other than <code>0</code>.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values: <code>0 | 1 | 5 | 10 | 15 | 30 | 60</code> </p> <p>Default: <code>0</code> </p>",
          ),
        ),
      ]),
    ),
    DBPortNumber: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The port number on which the database accepts connections.</p> <p>The value of the <code>DBPortNumber</code> parameter must not match any of the port values specified for options in the option group for the DB instance.</p> <p>If you change the <code>DBPortNumber</code> value, your database restarts regardless of the value of the <code>ApplyImmediately</code> parameter.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values: <code>1150-65535</code> </p> <p>Default:</p> <ul> <li> <p>Amazon Aurora - <code>3306</code> </p> </li> <li> <p>RDS for MariaDB - <code>3306</code> </p> </li> <li> <p>RDS for Microsoft SQL Server - <code>1433</code> </p> </li> <li> <p>RDS for MySQL - <code>3306</code> </p> </li> <li> <p>RDS for Oracle - <code>1521</code> </p> </li> <li> <p>RDS for PostgreSQL - <code>5432</code> </p> </li> </ul> <p>Constraints:</p> <ul> <li> <p>For RDS for Microsoft SQL Server, the value can't be <code>1234</code>, <code>1434</code>, <code>3260</code>, <code>3343</code>, <code>3389</code>, <code>47001</code>, or <code>49152-49156</code>.</p> </li> </ul>",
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
            "<p>Specifies whether the DB instance is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p> <code>PubliclyAccessible</code> only applies to DB instances in a VPC. The DB instance must be part of a public subnet and <code>PubliclyAccessible</code> must be enabled for it to be publicly accessible.</p> <p>Changes to the <code>PubliclyAccessible</code> parameter are applied immediately regardless of the value of the <code>ApplyImmediately</code> parameter.</p>",
          ),
        ),
      ]),
    ),
    MonitoringRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN for the IAM role that permits RDS to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.html#USER_Monitoring.OS.IAMRole">To create an IAM role for Amazon RDS Enhanced Monitoring</a> in the <i>Amazon RDS User Guide.</i> </p> <p>If <code>MonitoringInterval</code> is set to a value other than <code>0</code>, supply a <code>MonitoringRoleArn</code> value.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          ),
        ),
      ]),
    ),
    DomainIAMRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    DisableDomain: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether to remove the DB instance from the Active Directory domain.',
          ),
        ),
      ]),
    ),
    PromotionTier: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The order of priority in which an Aurora Replica is promoted to the primary instance after a failure of the existing primary instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html#Aurora.Managing.FaultTolerance"> Fault Tolerance for an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p> <p>Default: <code>1</code> </p> <p>Valid Values: <code>0 - 15</code> </p>',
          ),
        ),
      ]),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn't enabled.</p> <p>This setting doesn't apply to Amazon Aurora. Mapping Amazon Web Services IAM accounts to database accounts is managed by the DB cluster.</p> <p>For more information about IAM database authentication, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html\"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    EnablePerformanceInsights: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable Performance Insights for the DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html">Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          ),
        ),
      ]),
    ),
    PerformanceInsightsKMSKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you don't specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    PerformanceInsightsRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days to retain Performance Insights data.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p> <p>Valid Values:</p> <ul> <li> <p> <code>7</code> </p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23. Examples: <code>93</code> (3 months * 31), <code>341</code> (11 months * 31), <code>589</code> (19 months * 31)</p> </li> <li> <p> <code>731</code> </p> </li> </ul> <p>Default: <code>7</code> days</p> <p>If you specify a retention period that isn't valid, such as <code>94</code>, Amazon RDS returns an error.</p>",
          ),
        ),
      ]),
    ),
    CloudwatchLogsExportConfiguration: v.optional(
      v.intersect([
        CloudwatchLogsExportConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The log types to be enabled for export to CloudWatch Logs for a specific DB instance.</p> <p>A change to the <code>CloudwatchLogsExportConfiguration</code> parameter is always applied to the DB instance immediately. Therefore, the <code>ApplyImmediately</code> parameter has no effect.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    ProcessorFeatures: v.optional(
      v.intersect([
        ProcessorFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    UseDefaultProcessorFeatures: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether the DB instance class of the DB instance uses its default processor features.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          ),
        ),
      ]),
    ),
    MaxAllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          ),
        ),
      ]),
    ),
    CertificateRotationRestart: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether the DB instance is restarted when you rotate your SSL/TLS certificate.</p> <p>By default, the DB instance is restarted when you rotate your SSL/TLS certificate. The certificate is not updated until the DB instance is restarted.</p> <important> <p>Set this parameter only if you are <i>not</i> using SSL/TLS to connect to the DB instance.</p> </important> <p>If you are using SSL/TLS to connect to the DB instance, follow the appropriate instructions for your DB engine to rotate your SSL/TLS certificate:</p> <ul> <li> <p>For more information about rotating your SSL/TLS certificate for RDS DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL-certificate-rotation.html"> Rotating Your SSL/TLS Certificate.</a> in the <i>Amazon RDS User Guide.</i> </p> </li> <li> <p>For more information about rotating your SSL/TLS certificate for Aurora DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL-certificate-rotation.html"> Rotating Your SSL/TLS Certificate</a> in the <i>Amazon Aurora User Guide</i>.</p> </li> </ul> <p>This setting doesn\'t apply to RDS Custom DB instances.</p>',
          ),
        ),
      ]),
    ),
    ReplicaMode: v.optional(
      v.intersect([
        ReplicaModeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that sets the open mode of a replica database to either mounted or read-only.</p> <note> <p>Currently, this parameter is only supported for Oracle DB instances.</p> </note> <p>Mounted DB replicas are included in Oracle Enterprise Edition. The main use case for mounted replicas is cross-Region disaster recovery. The primary database doesn't use Active Data Guard to transmit information to the mounted replica. Because it doesn't accept user connections, a mounted replica can't serve a read-only workload. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/oracle-read-replicas.html\">Working with Oracle Read Replicas for Amazon RDS</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    EnableCustomerOwnedIp: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts DB instance.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    AwsBackupRecoveryPointArn: v.optional(
      v.intersect([
        AwsBackupRecoveryPointArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the recovery point in Amazon Web Services Backup.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    AutomationMode: v.optional(
      v.intersect([
        AutomationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The automation mode of the RDS Custom DB instance. If <code>full</code>, the DB instance automates monitoring and instance recovery. If <code>all paused</code>, the instance pauses automation for the duration set by <code>ResumeFullAutomationModeMinutes</code>.',
          ),
        ),
      ]),
    ),
    ResumeFullAutomationModeMinutes: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of minutes to pause the automation. When the time period ends, RDS Custom resumes full automation.</p> <p>Default: <code>60</code> </p> <p>Constraints:</p> <ul> <li> <p>Must be at least 60.</p> </li> <li> <p>Must be no more than 1,440.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB instance.</p> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid Values: <code>IPV4 | DUAL</code> </p>',
          ),
        ),
      ]),
    ),
    StorageThroughput: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The storage throughput value for the DB instance.</p> <p>This setting applies only to the <code>gp3</code> storage type.</p> <p>This setting doesn't apply to Amazon Aurora or RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    ManageMasterUserPassword: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>If the DB instance doesn't manage the master user password with Amazon Web Services Secrets Manager, you can turn on this management. In this case, you can't specify <code>MasterUserPassword</code>.</p> <p>If the DB instance already manages the master user password with Amazon Web Services Secrets Manager, and you specify that the master user password is not managed with Amazon Web Services Secrets Manager, then you must specify <code>MasterUserPassword</code>. In this case, Amazon RDS deletes the secret and uses the new password for the master user specified by <code>MasterUserPassword</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html\">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Can't manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    RotateMasterUserPassword: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to rotate the secret managed by Amazon Web Services Secrets Manager for the master user password.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB cluster. The secret value contains the updated password.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>You must apply the change immediately when rotating the master user password.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MasterUserSecretKmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if both of the following conditions are met:</p> <ul> <li> <p>The DB instance doesn't manage the master user password in Amazon Web Services Secrets Manager.</p> <p>If the DB instance already manages the master user password in Amazon Web Services Secrets Manager, you can't change the KMS key used to encrypt the secret.</p> </li> <li> <p>You are turning on <code>ManageMasterUserPassword</code> to manage the master user password in Amazon Web Services Secrets Manager.</p> <p>If you are turning on <code>ManageMasterUserPassword</code> and don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> </li> </ul> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>",
          ),
        ),
      ]),
    ),
    Engine: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The target Oracle DB engine when you convert a non-CDB to a CDB. This intermediate step is necessary to upgrade an Oracle Database 19c non-CDB to an Oracle Database 21c CDB.</p> <p>Note the following requirements:</p> <ul> <li> <p>Make sure that you specify <code>oracle-ee-cdb</code> or <code>oracle-se2-cdb</code>.</p> </li> <li> <p>Make sure that your DB engine runs Oracle Database 19c with an April 2021 or later RU.</p> </li> </ul> <p>Note the following limitations:</p> <ul> <li> <p>You can't convert a CDB to a non-CDB.</p> </li> <li> <p>You can't convert a replica database.</p> </li> <li> <p>You can't convert a non-CDB to a CDB and upgrade the engine version in the same command.</p> </li> <li> <p>You can't convert the existing custom parameter or option group when it has options or parameters that are permanent or persistent. In this situation, the DB instance reverts to the default option and parameter group. To avoid reverting to the default, specify a new parameter group with <code>--db-parameter-group-name</code> and a new option group with <code>--option-group-name</code>.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyDBInstanceMessageSchema = v.InferOutput<typeof ModifyDBInstanceMessageSchema>

export const ModifyDBParameterGroupMessageSchema = v.pipe(
  v.object({
    DBParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing <code>DBParameterGroup</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    Parameters: v.intersect([
      ParametersListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of parameter names, values, and the application methods for the parameter update. At least one parameter name, value, and application method must be supplied; later arguments are optional. A maximum of 20 parameters can be modified in a single request.</p> <p>Valid Values (for the application method): <code>immediate | pending-reboot</code> </p> <p>You can use the <code>immediate</code> value with dynamic parameters only. You can use the <code>pending-reboot</code> value for both dynamic and static parameters.</p> <p>When the application method is <code>immediate</code>, changes to dynamic parameters are applied immediately to the DB instances associated with the parameter group.</p> <p>When the application method is <code>pending-reboot</code>, changes to dynamic and static parameters are applied after a reboot without failover to the DB instances associated with the parameter group.</p> <note> <p>You can\'t use <code>pending-reboot</code> with dynamic parameters on RDS for SQL Server DB instances. Use <code>immediate</code>.</p> </note> <p>For more information on modifying DB parameters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithParamGroups.html">Working with DB parameter groups</a> in the <i>Amazon RDS User Guide</i>.</p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type ModifyDBParameterGroupMessageSchema = v.InferOutput<
  typeof ModifyDBParameterGroupMessageSchema
>

export const ModifyDBProxyEndpointRequestSchema = v.object({
  DBProxyEndpointName: v.intersect([
    DBProxyEndpointNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the DB proxy sociated with the DB proxy endpoint that you want to modify.',
      ),
    ),
  ]),
  NewDBProxyEndpointName: v.optional(
    v.intersect([
      DBProxyEndpointNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The new identifier for the <code>DBProxyEndpoint</code>. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
        ),
      ),
    ]),
  ),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The VPC security group IDs for the DB proxy endpoint. When the DB proxy endpoint uses a different VPC than the original proxy, you also specify a different set of security group IDs than for the original proxy.',
        ),
      ),
    ]),
  ),
})

export type ModifyDBProxyEndpointRequestSchema = v.InferOutput<
  typeof ModifyDBProxyEndpointRequestSchema
>

export const ModifyDBProxyRequestSchema = v.object({
  DBProxyName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The identifier for the <code>DBProxy</code> to modify.')),
  ]),
  NewDBProxyName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The new identifier for the <code>DBProxy</code>. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
        ),
      ),
    ]),
  ),
  Auth: v.optional(
    v.intersect([
      UserAuthConfigListSchema,
      v.pipe(
        v.any(),
        v.description('The new authentication settings for the <code>DBProxy</code>.'),
      ),
    ]),
  ),
  RequireTLS: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "Whether Transport Layer Security (TLS) encryption is required for connections to the proxy. By enabling this setting, you can enforce encrypted TLS connections to the proxy, even if the associated database doesn't use TLS.",
        ),
      ),
    ]),
  ),
  IdleClientTimeout: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds that a connection to the proxy can be inactive before the proxy disconnects it. You can set this value higher or lower than the connection timeout limit for the associated database.',
        ),
      ),
    ]),
  ),
  DebugLogging: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether the proxy includes detailed information about SQL statements in its logs. This information helps you to debug issues involving SQL behavior or the performance and scalability of the proxy connections. The debug information includes the text of SQL statements that you submit through the proxy. Thus, only enable this setting when needed for debugging, and only when you have security measures in place to safeguard any sensitive information that appears in the logs.',
        ),
      ),
    ]),
  ),
  RoleArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM role that the proxy uses to access secrets in Amazon Web Services Secrets Manager.',
        ),
      ),
    ]),
  ),
  SecurityGroups: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description('The new list of security groups for the <code>DBProxy</code>.'),
      ),
    ]),
  ),
})

export type ModifyDBProxyRequestSchema = v.InferOutput<typeof ModifyDBProxyRequestSchema>

export const ModifyDBProxyTargetGroupRequestSchema = v.object({
  TargetGroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the target group to modify.')),
  ]),
  DBProxyName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the proxy.')),
  ]),
  ConnectionPoolConfig: v.optional(
    v.intersect([
      ConnectionPoolConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The settings that determine the size and behavior of the connection pool for the target group.',
        ),
      ),
    ]),
  ),
  NewName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The new name for the modified <code>DBProxyTarget</code>. An identifier must begin with a letter and must contain only ASCII letters, digits, and hyphens; it can't end with a hyphen or contain two consecutive hyphens.",
        ),
      ),
    ]),
  ),
})

export type ModifyDBProxyTargetGroupRequestSchema = v.InferOutput<
  typeof ModifyDBProxyTargetGroupRequestSchema
>

export const ModifyDBSnapshotAttributeMessageSchema = v.pipe(
  v.object({
    DBSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the DB snapshot to modify the attributes for.'),
      ),
    ]),
    AttributeName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB snapshot attribute to modify.</p> <p>To manage authorization for other Amazon Web Services accounts to copy or restore a manual DB snapshot, set this value to <code>restore</code>.</p> <note> <p>To view the list of attributes available to modify, use the <a>DescribeDBSnapshotAttributes</a> API operation.</p> </note>',
        ),
      ),
    ]),
    ValuesToAdd: v.optional(
      v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of DB snapshot attributes to add to the attribute specified by <code>AttributeName</code>.</p> <p>To authorize other Amazon Web Services accounts to copy or restore a manual snapshot, set this list to include one or more Amazon Web Services account IDs, or <code>all</code> to make the manual DB snapshot restorable by any Amazon Web Services account. Do not add the <code>all</code> value for any manual DB snapshots that contain private information that you don't want available to all Amazon Web Services accounts.</p>",
          ),
        ),
      ]),
    ),
    ValuesToRemove: v.optional(
      v.intersect([
        AttributeValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of DB snapshot attributes to remove from the attribute specified by <code>AttributeName</code>.</p> <p>To remove authorization for other Amazon Web Services accounts to copy or restore a manual snapshot, set this list to include one or more Amazon Web Services account identifiers, or <code>all</code> to remove authorization for any Amazon Web Services account to copy or restore the DB snapshot. If you specify <code>all</code>, an Amazon Web Services account whose account ID is explicitly added to the <code>restore</code> attribute can still copy or restore the manual DB snapshot.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyDBSnapshotAttributeMessageSchema = v.InferOutput<
  typeof ModifyDBSnapshotAttributeMessageSchema
>

export const ModifyDBSnapshotMessageSchema = v.object({
  DBSnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The identifier of the DB snapshot to modify.')),
  ]),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The engine version to upgrade the DB snapshot to.</p> <p>The following are the database engines and engine versions that are available when you upgrade a DB snapshot.</p> <p> <b>MySQL</b> </p> <ul> <li> <p> <code>5.5.46</code> (supported for 5.1 DB snapshots)</p> </li> </ul> <p> <b>Oracle</b> </p> <ul> <li> <p> <code>19.0.0.0.ru-2022-01.rur-2022-01.r1</code> (supported for 12.2.0.1 DB snapshots)</p> </li> <li> <p> <code>19.0.0.0.ru-2022-07.rur-2022-07.r1</code> (supported for 12.1.0.2 DB snapshots)</p> </li> <li> <p> <code>12.1.0.2.v8</code> (supported for 12.1.0.1 DB snapshots)</p> </li> <li> <p> <code>11.2.0.4.v12</code> (supported for 11.2.0.2 DB snapshots)</p> </li> <li> <p> <code>11.2.0.4.v11</code> (supported for 11.2.0.3 DB snapshots)</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>For the list of engine versions that are available for upgrading a DB snapshot, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.html#USER_UpgradeDBInstance.PostgreSQL.MajorVersion"> Upgrading the PostgreSQL DB Engine for Amazon RDS</a>.</p>',
        ),
      ),
    ]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The option group to identify with the upgraded DB snapshot.</p> <p>You can specify this parameter when you upgrade an Oracle DB snapshot. The same option group considerations apply when upgrading a DB snapshot as when upgrading a DB instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Oracle.html#USER_UpgradeDBInstance.Oracle.OGPG.OG">Option group considerations</a> in the <i>Amazon RDS User Guide.</i> </p>',
        ),
      ),
    ]),
  ),
})

export type ModifyDBSnapshotMessageSchema = v.InferOutput<typeof ModifyDBSnapshotMessageSchema>

export const ModifyDBSubnetGroupMessageSchema = v.pipe(
  v.object({
    DBSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name for the DB subnet group. This value is stored as a lowercase string. You can't modify the default subnet group.</p> <p>Constraints: Must match the name of an existing DBSubnetGroup. Must not be default.</p> <p>Example: <code>mydbsubnetgroup</code> </p>",
        ),
      ),
    ]),
    DBSubnetGroupDescription: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description for the DB subnet group.')),
      ]),
    ),
    SubnetIds: v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(v.any(), v.description('The EC2 subnet IDs for the DB subnet group.')),
    ]),
  }),
  v.description('<p/>'),
)

export type ModifyDBSubnetGroupMessageSchema = v.InferOutput<
  typeof ModifyDBSubnetGroupMessageSchema
>

export const ModifyEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the RDS event notification subscription.')),
    ]),
    SnsTopicArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the SNS topic created for event notification. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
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
            "<p>The type of source that is generating the events. For example, if you want to be notified of events generated by a DB instance, you would set this parameter to db-instance. For RDS Proxy events, specify <code>db-proxy</code>. If this value isn't specified, all events are returned.</p> <p>Valid values: <code>db-instance</code> | <code>db-cluster</code> | <code>db-parameter-group</code> | <code>db-security-group</code> | <code>db-snapshot</code> | <code>db-cluster-snapshot</code> | <code>db-proxy</code> </p>",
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
            'A list of event categories for a source type (<code>SourceType</code>) that you want to subscribe to. You can see a list of the categories for a given source type in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.html">Events</a> in the <i>Amazon RDS User Guide</i> or by using the <code>DescribeEventCategories</code> operation.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether to activate the subscription.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyEventSubscriptionMessageSchema = v.InferOutput<
  typeof ModifyEventSubscriptionMessageSchema
>

export const ModifyGlobalClusterMessageSchema = v.partial(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The cluster identifier for the global cluster to modify. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing global database cluster.</p> </li> </ul>",
        ),
      ),
    ]),
    NewGlobalClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The new cluster identifier for the global database cluster. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster2</code> </p>",
        ),
      ),
    ]),
    DeletionProtection: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether to enable deletion protection for the global database cluster. The global database cluster can't be deleted when deletion protection is enabled.",
        ),
      ),
    ]),
    EngineVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The version number of the database engine to which you want to upgrade. </p> <p>To list all of the available engine versions for <code>aurora-mysql</code> (for MySQL-based Aurora global databases), use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query '*[]|[?SupportsGlobalDatabases == `true`].[EngineVersion]'</code> </p> <p>To list all of the available engine versions for <code>aurora-postgresql</code> (for PostgreSQL-based Aurora global databases), use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-postgresql --query '*[]|[?SupportsGlobalDatabases == `true`].[EngineVersion]'</code> </p>",
        ),
      ),
    ]),
    AllowMajorVersionUpgrade: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies whether to allow major version upgrades.</p> <p>Constraints: Must be enabled if you specify a value for the <code>EngineVersion</code> parameter that's a different major version than the global cluster's current version.</p> <p>If you upgrade the major version of a global database, the cluster and DB instance parameter groups are set to the default parameter groups for the new version. Apply any custom parameter groups after completing the upgrade.</p>",
        ),
      ),
    ]),
  }),
)

export type ModifyGlobalClusterMessageSchema = v.InferOutput<
  typeof ModifyGlobalClusterMessageSchema
>

export const OptionConfigurationListSchema = v.array(
  v.intersect([OptionConfigurationSchema, v.any()]),
)

export type OptionConfigurationListSchema = v.InferOutput<typeof OptionConfigurationListSchema>

export const OptionNamesListSchema = v.array(StringSchema)

export type OptionNamesListSchema = v.InferOutput<typeof OptionNamesListSchema>

export const ModifyOptionGroupMessageSchema = v.pipe(
  v.object({
    OptionGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the option group to be modified.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group, and that option group can't be removed from a DB instance once it is associated with a DB instance</p>",
        ),
      ),
    ]),
    OptionsToInclude: v.optional(
      v.intersect([
        OptionConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Options in this list are added to the option group or, if already present, the specified configuration is used to update the existing configuration.',
          ),
        ),
      ]),
    ),
    OptionsToRemove: v.optional(
      v.intersect([
        OptionNamesListSchema,
        v.pipe(v.any(), v.description('Options in this list are removed from the option group.')),
      ]),
    ),
    ApplyImmediately: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to apply the change immediately or during the next maintenance window for each instance associated with the option group.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyOptionGroupMessageSchema = v.InferOutput<typeof ModifyOptionGroupMessageSchema>

export const PromoteReadReplicaDBClusterMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The identifier of the DB cluster read replica to promote. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB cluster read replica.</p> </li> </ul> <p>Example: <code>my-cluster-replica1</code> </p>",
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type PromoteReadReplicaDBClusterMessageSchema = v.InferOutput<
  typeof PromoteReadReplicaDBClusterMessageSchema
>

export const PromoteReadReplicaMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB instance identifier. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing read replica DB instance.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>',
        ),
      ),
    ]),
    BackupRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days for which automated backups are retained. Setting this parameter to a positive number enables backups. Setting this parameter to 0 disables automated backups.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 0 to 35.</p> </li> <li> <p>Can't be set to 0 if the DB instance is a source to read replicas.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    PreferredBackupWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The daily time range during which automated backups are created if automated backups are enabled, using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/AdjustingTheMaintenanceWindow.html"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type PromoteReadReplicaMessageSchema = v.InferOutput<typeof PromoteReadReplicaMessageSchema>

export const PurchaseReservedDBInstancesOfferingMessageSchema = v.pipe(
  v.object({
    ReservedDBInstancesOfferingId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the Reserved DB instance offering to purchase.</p> <p>Example: 438012d3-4052-4cc7-b2e3-8d3372e0e706</p>',
        ),
      ),
    ]),
    ReservedDBInstanceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Customer-specified identifier to track this reservation.</p> <p>Example: myreservationID</p>',
          ),
        ),
      ]),
    ),
    DBInstanceCount: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of instances to reserve.</p> <p>Default: <code>1</code> </p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
  }),
  v.description('<p/>'),
)

export type PurchaseReservedDBInstancesOfferingMessageSchema = v.InferOutput<
  typeof PurchaseReservedDBInstancesOfferingMessageSchema
>

export const RebootDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The DB cluster identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type RebootDBClusterMessageSchema = v.InferOutput<typeof RebootDBClusterMessageSchema>

export const RebootDBInstanceMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBInstance.</p> </li> </ul>',
        ),
      ),
    ]),
    ForceFailover: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the reboot is conducted through a Multi-AZ failover.</p> <p>Constraint: You can't enable force failover if the instance isn't configured for Multi-AZ.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RebootDBInstanceMessageSchema = v.InferOutput<typeof RebootDBInstanceMessageSchema>

export const RegisterDBProxyTargetsRequestSchema = v.object({
  DBProxyName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the <code>DBProxy</code> that is associated with the <code>DBProxyTargetGroup</code>.',
      ),
    ),
  ]),
  TargetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the <code>DBProxyTargetGroup</code>.')),
    ]),
  ),
  DBInstanceIdentifiers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('One or more DB instance identifiers.')),
    ]),
  ),
  DBClusterIdentifiers: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('One or more DB cluster identifiers.')),
    ]),
  ),
})

export type RegisterDBProxyTargetsRequestSchema = v.InferOutput<
  typeof RegisterDBProxyTargetsRequestSchema
>

export const RemoveFromGlobalClusterMessageSchema = v.partial(
  v.object({
    GlobalClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The cluster identifier to detach from the Aurora global database cluster.'),
      ),
    ]),
    DbClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) identifying the cluster that was detached from the Aurora global database cluster.',
        ),
      ),
    ]),
  }),
)

export type RemoveFromGlobalClusterMessageSchema = v.InferOutput<
  typeof RemoveFromGlobalClusterMessageSchema
>

export const RemoveRoleFromDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the DB cluster to disassociate the IAM role from.')),
  ]),
  RoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to disassociate from the Aurora DB cluster, for example <code>arn:aws:iam::123456789012:role/AuroraAccessRole</code>.',
      ),
    ),
  ]),
  FeatureName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the feature for the DB cluster that the IAM role is to be disassociated from. For information about supported feature names, see <a>DBEngineVersion</a>.',
        ),
      ),
    ]),
  ),
})

export type RemoveRoleFromDBClusterMessageSchema = v.InferOutput<
  typeof RemoveRoleFromDBClusterMessageSchema
>

export const RemoveRoleFromDBInstanceMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the DB instance to disassociate the IAM role from.'),
    ),
  ]),
  RoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to disassociate from the DB instance, for example, <code>arn:aws:iam::123456789012:role/AccessRole</code>.',
      ),
    ),
  ]),
  FeatureName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the feature for the DB instance that the IAM role is to be disassociated from. For information about supported feature names, see <code>DBEngineVersion</code>.',
      ),
    ),
  ]),
})

export type RemoveRoleFromDBInstanceMessageSchema = v.InferOutput<
  typeof RemoveRoleFromDBInstanceMessageSchema
>

export const RemoveSourceIdentifierFromSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the RDS event notification subscription you want to remove a source identifier from.',
        ),
      ),
    ]),
    SourceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The source identifier to be removed from the subscription, such as the <b>DB instance identifier</b> for a DB instance or the name of a security group.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type RemoveSourceIdentifierFromSubscriptionMessageSchema = v.InferOutput<
  typeof RemoveSourceIdentifierFromSubscriptionMessageSchema
>

export const RemoveTagsFromResourceMessageSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon RDS resource that the tags are removed from. This value is an Amazon Resource Name (ARN). For information about creating an ARN, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.ARN.html#USER_Tagging.ARN.Constructing"> Constructing an ARN for Amazon RDS</a> in the <i>Amazon RDS User Guide.</i> ',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      KeyListSchema,
      v.pipe(v.any(), v.description('The tag key (name) of the tag to be removed.')),
    ]),
  }),
  v.description('<p/>'),
)

export type RemoveTagsFromResourceMessageSchema = v.InferOutput<
  typeof RemoveTagsFromResourceMessageSchema
>

export const ResetDBClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    DBClusterParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the DB cluster parameter group to reset.')),
    ]),
    ResetAllParameters: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value that indicates whether to reset all parameters in the DB cluster parameter group to their default values. You can't use this parameter if there is a list of parameter names specified for the <code>Parameters</code> parameter.",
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
            "A list of parameter names in the DB cluster parameter group to reset to the default values. You can't use this parameter if the <code>ResetAllParameters</code> parameter is enabled.",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ResetDBClusterParameterGroupMessageSchema = v.InferOutput<
  typeof ResetDBClusterParameterGroupMessageSchema
>

export const ResetDBParameterGroupMessageSchema = v.pipe(
  v.object({
    DBParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must match the name of an existing <code>DBParameterGroup</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    ResetAllParameters: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to reset all parameters in the DB parameter group to default values. By default, all parameters in the DB parameter group are reset to default values.',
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
            '<p>To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <p> <b>MySQL</b> </p> <p>Valid Values (for Apply method): <code>immediate</code> | <code>pending-reboot</code> </p> <p>You can use the immediate value with dynamic parameters only. You can use the <code>pending-reboot</code> value for both dynamic and static parameters, and changes are applied when DB instance reboots.</p> <p> <b>MariaDB</b> </p> <p>Valid Values (for Apply method): <code>immediate</code> | <code>pending-reboot</code> </p> <p>You can use the immediate value with dynamic parameters only. You can use the <code>pending-reboot</code> value for both dynamic and static parameters, and changes are applied when DB instance reboots.</p> <p> <b>Oracle</b> </p> <p>Valid Values (for Apply method): <code>pending-reboot</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ResetDBParameterGroupMessageSchema = v.InferOutput<
  typeof ResetDBParameterGroupMessageSchema
>

export const RestoreDBClusterFromS3MessageSchema = v.object({
  AvailabilityZones: v.optional(
    v.intersect([
      AvailabilityZonesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of Availability Zones (AZs) where instances in the restored DB cluster can be created.',
        ),
      ),
    ]),
  ),
  BackupRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of days for which automated backups of the restored DB cluster are retained. You must specify a minimum value of 1.</p> <p>Default: 1</p> <p>Constraints:</p> <ul> <li> <p>Must be a value from 1 to 35</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  CharacterSetName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates that the restored DB cluster should be associated with the specified CharacterSet.',
        ),
      ),
    ]),
  ),
  DatabaseName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The database name for the restored DB cluster.')),
    ]),
  ),
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the DB cluster to create from the source data in the Amazon S3 bucket. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>my-cluster1</code> </p>",
      ),
    ),
  ]),
  DBClusterParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB cluster parameter group to associate with the restored DB cluster. If this argument is omitted, the default parameter group for the engine version is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBClusterParameterGroup.</p> </li> </ul>',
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
          'A list of EC2 VPC security groups to associate with the restored DB cluster.',
        ),
      ),
    ]),
  ),
  DBSubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A DB subnet group to associate with the restored DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p>',
        ),
      ),
    ]),
  ),
  Engine: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the database engine to be used for this DB cluster.</p> <p>Valid Values: <code>aurora-mysql</code> (for Aurora MySQL)</p>',
      ),
    ),
  ]),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The version number of the database engine to use.</p> <p>To list all of the available engine versions for <code>aurora-mysql</code> (Aurora MySQL), use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p> <b>Aurora MySQL</b> </p> <p>Examples: <code>5.7.mysql_aurora.2.07.1</code>, <code>8.0.mysql_aurora.3.02.0</code> </p>',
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
          '<p>The port number on which the instances in the restored DB cluster accept connections.</p> <p>Default: <code>3306</code> </p>',
        ),
      ),
    ]),
  ),
  MasterUsername: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The name of the master user for the restored DB cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 16 letters or numbers.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> </li> </ul>",
      ),
    ),
  ]),
  MasterUserPassword: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The password for the master database user. This password can contain any printable ASCII character except "/", """, or "@".</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 8 to 41 characters.</p> </li> <li> <p>Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A value that indicates that the restored DB cluster should be associated with the specified option group.</p> <p>Permanent options can't be removed from an option group. An option group can't be removed from a DB cluster once it is associated with a DB cluster.</p>",
        ),
      ),
    ]),
  ),
  PreferredBackupWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The daily time range during which automated backups are created if automated backups are enabled using the <code>BackupRetentionPeriod</code> parameter.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region. To view the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Backups.html#Aurora.Managing.Backups.BackupWindow"> Backup window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
          '<p>The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC).</p> <p>Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week. To see the time blocks available, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_UpgradeDBInstance.Maintenance.html#AdjustingTheMaintenanceWindow.Aurora"> Adjusting the Preferred Maintenance Window</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> <p>Constraints: Minimum 30-minute window.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(TagListSchema),
  StorageEncrypted: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description('A value that indicates whether the restored DB cluster is encrypted.'),
      ),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services KMS key identifier for an encrypted DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If the StorageEncrypted parameter is enabled, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon RDS will use your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>',
        ),
      ),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  SourceEngine: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The identifier for the database engine that was backed up to create the files stored in the Amazon S3 bucket.</p> <p>Valid values: <code>mysql</code> </p>',
      ),
    ),
  ]),
  SourceEngineVersion: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The version of the database that the backup files were created from.</p> <p>MySQL versions 5.5, 5.6, and 5.7 are supported.</p> <p>Example: <code>5.6.40</code>, <code>5.7.28</code> </p>',
      ),
    ),
  ]),
  S3BucketName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the Amazon S3 bucket that contains the data used to create the Amazon Aurora DB cluster.',
      ),
    ),
  ]),
  S3Prefix: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The prefix for all of the file names that contain the data used to create the Amazon Aurora DB cluster. If you do not specify a <b>SourceS3Prefix</b> value, then the Amazon Aurora DB cluster is created by using all of the files in the Amazon S3 bucket.',
        ),
      ),
    ]),
  ),
  S3IngestionRoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Amazon Web Services Identity and Access Management (IAM) role that authorizes Amazon RDS to access the Amazon S3 bucket on your behalf.',
      ),
    ),
  ]),
  BacktrackWindow: v.optional(
    v.intersect([
      LongOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The target backtrack window, in seconds. To disable backtracking, set this value to 0.</p> <note> <p>Currently, Backtrack is only supported for Aurora MySQL DB clusters.</p> </note> <p>Default: 0</p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  EnableCloudwatchLogsExports: v.optional(
    v.intersect([
      LogTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The list of logs that the restored DB cluster is to export to CloudWatch Logs. The values in the list depend on the DB engine being used.</p> <p> <b>Aurora MySQL</b> </p> <p>Possible values are <code>audit</code>, <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.",
        ),
      ),
    ]),
  ),
  CopyTagsToSnapshot: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether to copy all tags from the restored DB cluster to snapshots of the restored DB cluster. The default is not to copy them.',
        ),
      ),
    ]),
  ),
  Domain: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specify the Active Directory directory ID to restore the DB cluster in. The domain must be created prior to this operation.</p> <p>For Amazon Aurora DB clusters, Amazon RDS can use Kerberos Authentication to authenticate users that connect to the DB cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/kerberos-authentication.html">Kerberos Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  DomainIAMRoleName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the name of the IAM role to be used when making API calls to the Directory Service.',
        ),
      ),
    ]),
  ),
  ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
  NetworkType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The network type of the DB cluster.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p>',
        ),
      ),
    ]),
  ),
  ManageMasterUserPassword: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Can\'t manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  MasterUserSecretKmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If you don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>",
        ),
      ),
    ]),
  ),
  StorageType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the storage type to be associated with the DB cluster.</p> <p>Valid values: <code>aurora</code>, <code>aurora-iopt1</code> </p> <p>Default: <code>aurora</code> </p> <p>Valid for: Aurora DB clusters only</p>',
        ),
      ),
    ]),
  ),
})

export type RestoreDBClusterFromS3MessageSchema = v.InferOutput<
  typeof RestoreDBClusterFromS3MessageSchema
>

export const RestoreDBClusterFromSnapshotMessageSchema = v.pipe(
  v.object({
    AvailabilityZones: v.optional(
      v.intersect([
        AvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Provides the list of Availability Zones (AZs) where instances in the restored DB cluster can be created.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the DB cluster to create from the DB snapshot or DB cluster snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
        ),
      ),
    ]),
    SnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier for the DB snapshot or DB cluster snapshot to restore from.</p> <p>You can use either the name or the Amazon Resource Name (ARN) to specify a DB cluster snapshot. However, you can use only the ARN to specify a DB snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing Snapshot.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
        ),
      ),
    ]),
    Engine: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The database engine to use for the new DB cluster.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
        ),
      ),
    ]),
    EngineVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version of the database engine to use for the new DB cluster. If you don\'t specify an engine version, the default version for the database engine in the Amazon Web Services Region is used.</p> <p>To list all of the available engine versions for Aurora MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for Aurora PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine aurora-postgresql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for MySQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine mysql --query "DBEngineVersions[].EngineVersion"</code> </p> <p>To list all of the available engine versions for RDS for PostgreSQL, use the following command:</p> <p> <code>aws rds describe-db-engine-versions --engine postgres --query "DBEngineVersions[].EngineVersion"</code> </p> <p> <b>Aurora MySQL</b> </p> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Updates.html">Database engine updates for Amazon Aurora MySQL</a> in the <i>Amazon Aurora User Guide</i>.</p> <p> <b>Aurora PostgreSQL</b> </p> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.Updates.20180305.html">Amazon Aurora PostgreSQL releases and engine versions</a> in the <i>Amazon Aurora User Guide</i>.</p> <p> <b>MySQL</b> </p> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_MySQL.html#MySQL.Concepts.VersionMgmt">Amazon RDS for MySQL</a> in the <i>Amazon RDS User Guide.</i> </p> <p> <b>PostgreSQL</b> </p> <p>See <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts">Amazon RDS for PostgreSQL versions and extensions</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
            '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: This value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB cluster.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    DBSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the DB subnet group to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DB subnet group.</p> <p>Example: <code>mydbsubnetgroup</code> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    DatabaseName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The database name for the restored DB cluster.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the option group to use for the restored DB cluster.</p> <p>DB clusters are associated with a default option group that can't be modified.</p>",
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
            '<p>A list of VPC security groups that the new DB cluster will belong to.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tags to be assigned to the restored DB cluster.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
            "<p>The Amazon Web Services KMS key identifier to use when restoring an encrypted DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>When you don't specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the DB snapshot or DB cluster snapshot.</p> </li> <li> <p>If the DB snapshot or DB cluster snapshot in <code>SnapshotIdentifier</code> isn't encrypted, then the restored DB cluster isn't encrypted.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    BacktrackWindow: v.optional(
      v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target backtrack window, in seconds. To disable backtracking, set this value to 0.</p> <note> <p>Currently, Backtrack is only supported for Aurora MySQL DB clusters.</p> </note> <p>Default: 0</p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of logs that the restored DB cluster is to export to Amazon CloudWatch Logs. The values in the list depend on the DB engine being used.</p> <p> <b>RDS for MySQL</b> </p> <p>Possible values are <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p> <b>RDS for PostgreSQL</b> </p> <p>Possible values are <code>postgresql</code> and <code>upgrade</code>.</p> <p> <b>Aurora MySQL</b> </p> <p>Possible values are <code>audit</code>, <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p> <b>Aurora PostgreSQL</b> </p> <p>Possible value is <code>postgresql</code>.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    EngineMode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DB engine mode of the DB cluster, either <code>provisioned</code> or <code>serverless</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBCluster.html"> CreateDBCluster</a>.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    ScalingConfiguration: v.optional(
      v.intersect([
        ScalingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For DB clusters in <code>serverless</code> DB engine mode, the scaling properties of the DB cluster.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DBClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB cluster parameter group to associate with this DB cluster. If this argument is omitted, the default DB cluster parameter group for the specified engine is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing default DB cluster parameter group.</p> </li> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to copy all tags from the restored DB cluster to snapshots of the restored DB cluster. The default is not to copy them.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the Active Directory directory ID to restore the DB cluster in. The domain must be created prior to this operation. Currently, only MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances can be created in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DomainIAMRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the name of the IAM role to be used when making API calls to the Directory Service.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DBClusterInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of the each DB instance in the Multi-AZ DB cluster, for example db.m6gd.xlarge. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines.</p> <p>For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid for: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    StorageType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the storage type to be associated with the DB cluster.</p> <p>When specified for a Multi-AZ DB cluster, a value for the <code>Iops</code> parameter is required.</p> <p>Valid values: <code>aurora</code>, <code>aurora-iopt1</code> (Aurora DB clusters); <code>io1</code> (Multi-AZ DB clusters)</p> <p>Default: <code>aurora</code> (Aurora DB clusters); <code>io1</code> (Multi-AZ DB clusters)</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.</p> <p>For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Constraints: Must be a multiple between .5 and 50 of the storage amount for the DB instance.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
            "<p>A value that indicates whether the DB cluster is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB cluster isn't publicly accessible, it is an internal DB cluster with a DNS name that resolves to a private IP address.</p> <p>Default: The default behavior varies depending on whether <code>DBSubnetGroupName</code> is specified.</p> <p>If <code>DBSubnetGroupName</code> isn't specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the default VPC in the target Region has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>If <code>DBSubnetGroupName</code> is specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the subnets are part of a VPC that has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB cluster.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RestoreDBClusterFromSnapshotMessageSchema = v.InferOutput<
  typeof RestoreDBClusterFromSnapshotMessageSchema
>

export const RestoreDBClusterToPointInTimeMessageSchema = v.pipe(
  v.object({
    DBClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the new DB cluster to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
        ),
      ),
    ]),
    RestoreType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of restore to be performed. You can specify one of the following values:</p> <ul> <li> <p> <code>full-copy</code> - The new DB cluster is restored as a full copy of the source DB cluster.</p> </li> <li> <p> <code>copy-on-write</code> - The new DB cluster is restored as a clone of the source DB cluster.</p> </li> </ul> <p>If you don't specify a <code>RestoreType</code> value, then the new DB cluster is restored as a full copy of the source DB cluster.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    SourceDBClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the source DB cluster from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBCluster.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    RestoreToTime: v.optional(
      v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The date and time to restore the DB cluster to.</p> <p>Valid Values: Value must be a time in Universal Coordinated Time (UTC) format</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the DB instance</p> </li> <li> <p>Must be specified if <code>UseLatestRestorableTime</code> parameter isn't provided</p> </li> <li> <p>Can't be specified if the <code>UseLatestRestorableTime</code> parameter is enabled</p> </li> <li> <p>Can't be specified if the <code>RestoreType</code> parameter is <code>copy-on-write</code> </p> </li> </ul> <p>Example: <code>2015-03-07T23:45:00Z</code> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    UseLatestRestorableTime: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether to restore the DB cluster to the latest restorable backup time. By default, the DB cluster isn't restored to the latest restorable backup time.</p> <p>Constraints: Can't be specified if <code>RestoreToTime</code> parameter is provided.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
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
            '<p>The port number on which the new DB cluster accepts connections.</p> <p>Constraints: A value from <code>1150-65535</code>.</p> <p>Default: The default port for the engine.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    DBSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DB subnet group name to use for the new DB cluster.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the option group for the new DB cluster.</p> <p>DB clusters are associated with a default option group that can't be modified.</p>",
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
            '<p>A list of VPC security groups that the new DB cluster belongs to.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Web Services KMS key identifier to use when restoring an encrypted DB cluster from an encrypted DB cluster.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>You can restore to a new DB cluster and encrypt the new DB cluster with a KMS key that is different from the KMS key used to encrypt the source DB cluster. The new DB cluster is encrypted with the KMS key identified by the <code>KmsKeyId</code> parameter.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then the following occurs:</p> <ul> <li> <p>If the DB cluster is encrypted, then the restored DB cluster is encrypted using the KMS key that was used to encrypt the source DB cluster.</p> </li> <li> <p>If the DB cluster isn't encrypted, then the restored DB cluster isn't encrypted.</p> </li> </ul> <p>If <code>DBClusterIdentifier</code> refers to a DB cluster that isn't encrypted, then the restore request is rejected.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    BacktrackWindow: v.optional(
      v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The target backtrack window, in seconds. To disable backtracking, set this value to 0.</p> <p>Default: 0</p> <p>Constraints:</p> <ul> <li> <p>If specified, this value must be set to a number from 0 to 259,200 (72 hours).</p> </li> </ul> <p>Valid for: Aurora MySQL DB clusters only</p>',
          ),
        ),
      ]),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of logs that the restored DB cluster is to export to CloudWatch Logs. The values in the list depend on the DB engine being used.</p> <p> <b>RDS for MySQL</b> </p> <p>Possible values are <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p> <b>RDS for PostgreSQL</b> </p> <p>Possible values are <code>postgresql</code> and <code>upgrade</code>.</p> <p> <b>Aurora MySQL</b> </p> <p>Possible values are <code>audit</code>, <code>error</code>, <code>general</code>, and <code>slowquery</code>.</p> <p> <b>Aurora PostgreSQL</b> </p> <p>Possible value is <code>postgresql</code>.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    DBClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB cluster parameter group to associate with this DB cluster. If this argument is omitted, the default DB cluster parameter group for the specified engine is used.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DB cluster parameter group.</p> </li> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection isn't enabled.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>",
          ),
        ),
      ]),
    ),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to copy all tags from the restored DB cluster to snapshots of the restored DB cluster. The default is not to copy them.</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the Active Directory directory ID to restore the DB cluster in. The domain must be created prior to this operation.</p> <p>For Amazon Aurora DB clusters, Amazon RDS can use Kerberos Authentication to authenticate users that connect to the DB cluster. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/kerberos-authentication.html">Kerberos Authentication</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DomainIAMRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the name of the IAM role to be used when making API calls to the Directory Service.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    ScalingConfiguration: v.optional(
      v.intersect([
        ScalingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For DB clusters in <code>serverless</code> DB engine mode, the scaling properties of the DB cluster.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    EngineMode: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The engine mode of the new cluster. Specify <code>provisioned</code> or <code>serverless</code>, depending on the type of the cluster you are creating. You can create an Aurora Serverless v1 clone from a provisioned cluster, or a provisioned clone from an Aurora Serverless v1 cluster. To create a clone that is an Aurora Serverless v1 cluster, the original cluster must be an Aurora Serverless v1 cluster or an encrypted provisioned cluster.</p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    DBClusterInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of the each DB instance in the Multi-AZ DB cluster, for example db.m6gd.xlarge. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines.</p> <p>For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB instance class</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Valid for: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    StorageType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the storage type to be associated with the DB cluster.</p> <p>When specified for a Multi-AZ DB cluster, a value for the <code>Iops</code> parameter is required.</p> <p>Valid values: <code>aurora</code>, <code>aurora-iopt1</code> (Aurora DB clusters); <code>io1</code> (Multi-AZ DB clusters)</p> <p>Default: <code>aurora</code> (Aurora DB clusters); <code>io1</code> (Multi-AZ DB clusters)</p> <p>Valid for: Aurora DB clusters and Multi-AZ DB clusters</p>',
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
            "<p>A value that indicates whether the DB cluster is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB cluster isn't publicly accessible, it is an internal DB cluster with a DNS name that resolves to a private IP address.</p> <p>Default: The default behavior varies depending on whether <code>DBSubnetGroupName</code> is specified.</p> <p>If <code>DBSubnetGroupName</code> isn't specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the default VPC in the target Region doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the default VPC in the target Region has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>If <code>DBSubnetGroupName</code> is specified, and <code>PubliclyAccessible</code> isn't specified, the following applies:</p> <ul> <li> <p>If the subnets are part of a VPC that doesn’t have an internet gateway attached to it, the DB cluster is private.</p> </li> <li> <p>If the subnets are part of a VPC that has an internet gateway attached to it, the DB cluster is public.</p> </li> </ul> <p>Valid for: Multi-AZ DB clusters only</p>",
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.</p> <p>For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Constraints: Must be a multiple between .5 and 50 of the storage amount for the DB instance.</p> <p>Valid for: Multi-AZ DB clusters only</p>',
          ),
        ),
      ]),
    ),
    ServerlessV2ScalingConfiguration: v.optional(ServerlessV2ScalingConfigurationSchema),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB cluster.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB cluster. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon Aurora User Guide.</i> </p> <p>Valid for: Aurora DB clusters only</p>',
          ),
        ),
      ]),
    ),
    SourceDbClusterResourceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The resource ID of the source DB cluster from which to restore.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RestoreDBClusterToPointInTimeMessageSchema = v.InferOutput<
  typeof RestoreDBClusterToPointInTimeMessageSchema
>

export const RestoreDBInstanceFromDBSnapshotMessageSchema = v.pipe(
  v.object({
    DBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Name of the DB instance to create from the DB snapshot. This parameter isn't case-sensitive.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 numbers, letters, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>",
        ),
      ),
    ]),
    DBSnapshotIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier for the DB snapshot to restore from.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DBSnapshot.</p> </li> <li> <p>Can't be specified when <code>DBClusterSnapshotIdentifier</code> is specified.</p> </li> <li> <p>Must be specified when <code>DBClusterSnapshotIdentifier</code> isn't specified.</p> </li> <li> <p>If you are restoring from a shared manual DB snapshot, the <code>DBSnapshotIdentifier</code> must be the ARN of the shared DB snapshot.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    DBInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of the Amazon RDS DB instance, for example db.m4.large. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Default: The same DBInstanceClass as the original DB instance.</p>',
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
            '<p>The port number on which the database accepts connections.</p> <p>Default: The same port as the original DB instance</p> <p>Constraints: Value must be <code>1150-65535</code> </p>',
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
            "<p>The Availability Zone (AZ) where the DB instance will be created.</p> <p>Default: A random, system-chosen Availability Zone.</p> <p>Constraint: You can't specify the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p> <p>Example: <code>us-east-1a</code> </p>",
          ),
        ),
      ]),
    ),
    DBSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DB subnet group name to use for the new instance.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p>',
          ),
        ),
      ]),
    ),
    MultiAZ: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the DB instance is a Multi-AZ deployment.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraint: You can't specify the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p>",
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
            "<p>A value that indicates whether the DB instance is publicly accessible.</p> <p>When the DB instance is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB instance's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB instance's VPC. Access to the DB instance is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB instance doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether minor version upgrades are applied automatically to the DB instance during the maintenance window.</p> <p>If you restore an RDS Custom DB instance, you must disable this parameter.</p>',
          ),
        ),
      ]),
    ),
    LicenseModel: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>License model information for the restored DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: Same as source.</p> <p>Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>",
          ),
        ),
      ]),
    ),
    DBName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The database name for the restored DB instance.</p> <p>This parameter doesn't apply to the MySQL, PostgreSQL, or MariaDB engines. It also doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    Engine: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The database engine to use for the new instance.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source. For example, you can restore a MariaDB 10.1 DB instance from a MySQL 5.6 snapshot.</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>",
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the amount of provisioned IOPS for the DB instance, expressed in I/O operations per second. If this parameter isn\'t specified, the IOPS value is taken from the backup. If this parameter is set to 0, the new instance is converted to a non-PIOPS instance. The conversion takes additional time, though your DB instance is available for connections before the conversion starts.</p> <p>The provisioned IOPS value must follow the requirements for your database engine. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints: Must be an integer greater than 1000.</p>',
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the option group to be used for the restored DB instance.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group, and that option group can't be removed from a DB instance after it is associated with a DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
    StorageType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Valid values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>Default: <code>io1</code> if the <code>Iops</code> parameter is specified, otherwise <code>gp2</code> </p>',
          ),
        ),
      ]),
    ),
    TdeCredentialArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    TdeCredentialPassword: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The password for the given ARN from the key store in order to access the device.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
            "<p>A list of EC2 VPC security groups to associate with this DB instance.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the Active Directory directory ID to restore the DB instance in. The domain/ must be created prior to this operation. Currently, you can create only MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances in an Active Directory Domain.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          ),
        ),
      ]),
    ),
    DomainFqdn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          ),
        ),
      ]),
    ),
    DomainOu: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          ),
        ),
      ]),
    ),
    DomainAuthSecretArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Constraints:</p> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>',
          ),
        ),
      ]),
    ),
    DomainDnsIps: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
          ),
        ),
      ]),
    ),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to copy all tags from the restored DB instance to snapshots of the DB instance.</p> <p>In most cases, tags aren\'t copied by default. However, when you restore a DB instance from a DB snapshot, RDS checks whether you specify new tags. If yes, the new tags are added to the restored DB instance. If there are no new tags, RDS looks for the tags from the source DB instance for the DB snapshot, and then adds those tags to the restored DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html#USER_Tagging.CopyTags"> Copying tags to DB instance snapshots</a> in the <i>Amazon RDS User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    DomainIAMRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping is disabled.</p> <p>For more information about IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          ),
        ),
      ]),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of logs that the restored DB instance is to export to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          ),
        ),
      ]),
    ),
    ProcessorFeatures: v.optional(
      v.intersect([
        ProcessorFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    UseDefaultProcessorFeatures: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the DB instance class of the DB instance uses its default processor features.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    DBParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB parameter group to associate with this DB instance.</p> <p>If you don't specify a value for <code>DBParameterGroupName</code>, then RDS uses the default <code>DBParameterGroup</code> for the specified DB engine.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          ),
        ),
      ]),
    ),
    EnableCustomerOwnedIp: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts DB instance.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>This setting doesn\'t apply to RDS Custom.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    CustomIamInstanceProfile: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance. The instance profile must meet the following requirements:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required for RDS Custom.</p>',
          ),
        ),
      ]),
    ),
    BackupTarget: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies where automated backups and manual snapshots are stored for the restored DB instance.</p> <p>Possible values are <code>outposts</code> (Amazon Web Services Outposts) and <code>region</code> (Amazon Web Services Region). The default is <code>region</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB instance.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
    ),
    StorageThroughput: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the storage throughput value for the DB instance.</p> <p>This setting doesn't apply to RDS Custom or Amazon Aurora.</p>",
          ),
        ),
      ]),
    ),
    DBClusterSnapshotIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The identifier for the RDS for MySQL Multi-AZ DB cluster snapshot to restore from.</p> <p>For more information on Multi-AZ DB clusters, see <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html\"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing Multi-AZ DB cluster snapshot.</p> </li> <li> <p>Can't be specified when <code>DBSnapshotIdentifier</code> is specified.</p> </li> <li> <p>Must be specified when <code>DBSnapshotIdentifier</code> isn't specified.</p> </li> <li> <p>If you are restoring from a shared manual Multi-AZ DB cluster snapshot, the <code>DBClusterSnapshotIdentifier</code> must be the ARN of the shared snapshot.</p> </li> <li> <p>Can't be the identifier of an Aurora DB cluster snapshot.</p> </li> <li> <p>Can't be the identifier of an RDS for PostgreSQL Multi-AZ DB cluster snapshot.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    AllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of storage (in gibibytes) to allocate initially for the DB instance. Follow the allocation rules specified in CreateDBInstance.</p> <note> <p>Be sure to allocate enough storage for your new DB instance so that the restore operation can succeed. You can also allocate additional storage for future growth.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RestoreDBInstanceFromDBSnapshotMessageSchema = v.InferOutput<
  typeof RestoreDBInstanceFromDBSnapshotMessageSchema
>

export const RestoreDBInstanceFromS3MessageSchema = v.object({
  DBName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database to create when the DB instance is created. Follow the naming rules specified in <code>CreateDBInstance</code>.',
        ),
      ),
    ]),
  ),
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The DB instance identifier. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>mydbinstance</code> </p>",
      ),
    ),
  ]),
  AllocatedStorage: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount of storage (in gibibytes) to allocate initially for the DB instance. Follow the allocation rules specified in <code>CreateDBInstance</code>.</p> <note> <p>Be sure to allocate enough storage for your new DB instance so that the restore operation can succeed. You can also allocate additional storage for future growth.</p> </note>',
        ),
      ),
    ]),
  ),
  DBInstanceClass: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The compute and memory capacity of the DB instance, for example db.m4.large. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Importing from Amazon S3 isn\'t supported on the db.t2.micro DB instance class.</p>',
      ),
    ),
  ]),
  Engine: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the database engine to be used for this instance.</p> <p>Valid Values: <code>mysql</code> </p>',
      ),
    ),
  ]),
  MasterUsername: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name for the master user.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 16 letters or numbers.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> </li> </ul>",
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
          '<p>The password for the master user. The password can include any printable ASCII character except "/", """, or "@".</p> <p>Constraints: Can\'t be specified if <code>ManageMasterUserPassword</code> is turned on.</p> <p> <b>MariaDB</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>Microsoft SQL Server</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p> <p> <b>MySQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>Oracle</b> </p> <p>Constraints: Must contain from 8 to 30 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>',
        ),
      ),
    ]),
  ),
  DBSecurityGroups: v.optional(
    v.intersect([
      DBSecurityGroupNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of DB security groups to associate with this DB instance.</p> <p>Default: The default DB security group for the database engine.</p>',
        ),
      ),
    ]),
  ),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description('A list of VPC security groups to associate with this DB instance.'),
      ),
    ]),
  ),
  AvailabilityZone: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Availability Zone that the DB instance is created in. For information about Amazon Web Services Regions and Availability Zones, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.RegionsAndAvailabilityZones.html">Regions and Availability Zones</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Default: A random, system-chosen Availability Zone in the endpoint\'s Amazon Web Services Region.</p> <p>Example: <code>us-east-1d</code> </p> <p>Constraint: The <code>AvailabilityZone</code> parameter can\'t be specified if the DB instance is a Multi-AZ deployment. The specified Availability Zone must be in the same Amazon Web Services Region as the current endpoint.</p>',
        ),
      ),
    ]),
  ),
  DBSubnetGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A DB subnet group to associate with this DB instance.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p>',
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
          '<p>The time range each week during which system maintenance can occur, in Universal Coordinated Time (UTC). For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.Maintenance.html#Concepts.DBMaintenance">Amazon RDS Maintenance Window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>ddd:hh24:mi-ddd:hh24:mi</code>.</p> </li> <li> <p>Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred backup window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DBParameterGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the DB parameter group to associate with this DB instance.</p> <p>If you do not specify a value for <code>DBParameterGroupName</code>, then the default <code>DBParameterGroup</code> for the specified DB engine is used.</p>',
        ),
      ),
    ]),
  ),
  BackupRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of days for which automated backups are retained. Setting this parameter to a positive number enables backups. For more information, see <code>CreateDBInstance</code>.',
        ),
      ),
    ]),
  ),
  PreferredBackupWindow: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The time range each day during which automated backups are created if automated backups are enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow">Backup window</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Must be in the format <code>hh24:mi-hh24:mi</code>.</p> </li> <li> <p>Must be in Universal Coordinated Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>',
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
          '<p>The port number on which the database accepts connections.</p> <p>Type: Integer</p> <p>Valid Values: <code>1150</code>-<code>65535</code> </p> <p>Default: <code>3306</code> </p>',
        ),
      ),
    ]),
  ),
  MultiAZ: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "A value that indicates whether the DB instance is a Multi-AZ deployment. If the DB instance is a Multi-AZ deployment, you can't set the <code>AvailabilityZone</code> parameter.",
        ),
      ),
    ]),
  ),
  EngineVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the database engine to use. Choose the latest minor version of your database engine. For information about engine versions, see <code>CreateDBInstance</code>, or call <code>DescribeDBEngineVersions</code>.',
        ),
      ),
    ]),
  ),
  AutoMinorVersionUpgrade: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether minor engine upgrades are applied automatically to the DB instance during the maintenance window. By default, minor engine upgrades are not applied automatically.',
        ),
      ),
    ]),
  ),
  LicenseModel: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The license model for this DB instance. Use <code>general-public-license</code>.',
        ),
      ),
    ]),
  ),
  Iops: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of Provisioned IOPS (input/output operations per second) to allocate initially for the DB instance. For information about valid IOPS values, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html#USER_PIOPS">Amazon RDS Provisioned IOPS storage</a> in the <i>Amazon RDS User Guide.</i> ',
        ),
      ),
    ]),
  ),
  OptionGroupName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the option group to associate with this DB instance. If this argument is omitted, the default option group for the specified engine is used.',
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
          "<p>A value that indicates whether the DB instance is publicly accessible.</p> <p>When the DB instance is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB instance's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB instance's VPC. Access to the DB instance is ultimately controlled by the security group it uses. That public access is not permitted if the security group assigned to the DB instance doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags to associate with this DB instance. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
        ),
      ),
    ]),
  ),
  StorageType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Valid values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>Default: <code>io1</code> if the <code>Iops</code> parameter is specified; otherwise <code>gp2</code> </p>',
        ),
      ),
    ]),
  ),
  StorageEncrypted: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description('A value that indicates whether the new DB instance is encrypted or not.'),
      ),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services KMS key identifier for an encrypted DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If the <code>StorageEncrypted</code> parameter is enabled, and you do not specify a value for the <code>KmsKeyId</code> parameter, then Amazon RDS will use your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>',
        ),
      ),
    ]),
  ),
  CopyTagsToSnapshot: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether to copy all tags from the DB instance to snapshots of the DB instance. By default, tags are not copied.',
        ),
      ),
    ]),
  ),
  MonitoringInterval: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB instance. To disable collecting Enhanced Monitoring metrics, specify 0.</p> <p>If <code>MonitoringRoleArn</code> is specified, then you must also set <code>MonitoringInterval</code> to a value other than 0.</p> <p>Valid Values: 0, 1, 5, 10, 15, 30, 60</p> <p>Default: <code>0</code> </p>',
        ),
      ),
    ]),
  ),
  MonitoringRoleArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ARN for the IAM role that permits RDS to send enhanced monitoring metrics to Amazon CloudWatch Logs. For example, <code>arn:aws:iam:123456789012:role/emaccess</code>. For information on creating a monitoring role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Monitoring.OS.html#USER_Monitoring.OS.Enabling">Setting Up and Enabling Enhanced Monitoring</a> in the <i>Amazon RDS User Guide.</i> </p> <p>If <code>MonitoringInterval</code> is set to a value other than 0, then you must supply a <code>MonitoringRoleArn</code> value.</p>',
        ),
      ),
    ]),
  ),
  EnableIAMDatabaseAuthentication: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>For more information about IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide.</i> </p>',
        ),
      ),
    ]),
  ),
  SourceEngine: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the engine of your source database.</p> <p>Valid Values: <code>mysql</code> </p>',
      ),
    ),
  ]),
  SourceEngineVersion: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The version of the database that the backup files were created from.</p> <p>MySQL versions 5.6 and 5.7 are supported.</p> <p>Example: <code>5.6.40</code> </p>',
      ),
    ),
  ]),
  S3BucketName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The name of your Amazon S3 bucket that contains your database backup file.'),
    ),
  ]),
  S3Prefix: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The prefix of your Amazon S3 bucket.')),
    ]),
  ),
  S3IngestionRoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'An Amazon Web Services Identity and Access Management (IAM) role to allow Amazon RDS to access your Amazon S3 bucket.',
      ),
    ),
  ]),
  EnablePerformanceInsights: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to enable Performance Insights for the DB instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html">Using Amazon Performance Insights</a> in the <i>Amazon RDS User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  PerformanceInsightsKMSKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Web Services KMS key identifier for encryption of Performance Insights data.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p> <p>If you do not specify a value for <code>PerformanceInsightsKMSKeyId</code>, then Amazon RDS uses your default KMS key. There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>',
        ),
      ),
    ]),
  ),
  PerformanceInsightsRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The number of days to retain Performance Insights data. The default is 7 days. The following values are valid:</p> <ul> <li> <p>7</p> </li> <li> <p> <i>month</i> * 31, where <i>month</i> is a number of months from 1-23</p> </li> <li> <p>731</p> </li> </ul> <p>For example, the following values are valid:</p> <ul> <li> <p>93 (3 months * 31)</p> </li> <li> <p>341 (11 months * 31)</p> </li> <li> <p>589 (19 months * 31)</p> </li> <li> <p>731</p> </li> </ul> <p>If you specify a retention period such as 94, which isn't a valid value, RDS issues an error.</p>",
        ),
      ),
    ]),
  ),
  EnableCloudwatchLogsExports: v.optional(
    v.intersect([
      LogTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of logs that the restored DB instance is to export to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.',
        ),
      ),
    ]),
  ),
  ProcessorFeatures: v.optional(
    v.intersect([
      ProcessorFeatureListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.',
        ),
      ),
    ]),
  ),
  UseDefaultProcessorFeatures: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether the DB instance class of the DB instance uses its default processor features.',
        ),
      ),
    ]),
  ),
  DeletionProtection: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
        ),
      ),
    ]),
  ),
  MaxAllocatedStorage: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  NetworkType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The network type of the DB instance.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
        ),
      ),
    ]),
  ),
  StorageThroughput: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the storage throughput value for the DB instance.</p> <p>This setting doesn't apply to RDS Custom or Amazon Aurora.</p>",
        ),
      ),
    ]),
  ),
  ManageMasterUserPassword: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A value that indicates whether to manage the master user password with Amazon Web Services Secrets Manager.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-secrets-manager.html">Password management with Amazon Web Services Secrets Manager</a> in the <i>Amazon RDS User Guide.</i> </p> <p>Constraints:</p> <ul> <li> <p>Can\'t manage the master user password with Amazon Web Services Secrets Manager if <code>MasterUserPassword</code> is specified.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  MasterUserSecretKmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon Web Services KMS key identifier to encrypt a secret that is automatically generated and managed in Amazon Web Services Secrets Manager.</p> <p>This setting is valid only if the master user password is managed by RDS in Amazon Web Services Secrets Manager for the DB instance.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. To use a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN.</p> <p>If you don't specify <code>MasterUserSecretKmsKeyId</code>, then the <code>aws/secretsmanager</code> KMS key is used to encrypt the secret. If the secret is in a different Amazon Web Services account, then you can't use the <code>aws/secretsmanager</code> KMS key to encrypt the secret, and you must use a customer managed KMS key.</p> <p>There is a default KMS key for your Amazon Web Services account. Your Amazon Web Services account has a different default KMS key for each Amazon Web Services Region.</p>",
        ),
      ),
    ]),
  ),
})

export type RestoreDBInstanceFromS3MessageSchema = v.InferOutput<
  typeof RestoreDBInstanceFromS3MessageSchema
>

export const RestoreDBInstanceToPointInTimeMessageSchema = v.pipe(
  v.object({
    SourceDBInstanceIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the source DB instance from which to restore.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identifier of an existing DB instance.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    TargetDBInstanceIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the new DB instance to be created.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 letters, numbers, or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens</p> </li> </ul>",
        ),
      ),
    ]),
    RestoreTime: v.optional(
      v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The date and time to restore from.</p> <p>Valid Values: Value must be a time in Universal Coordinated Time (UTC) format</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the DB instance</p> </li> <li> <p>Can't be specified if the <code>UseLatestRestorableTime</code> parameter is enabled</p> </li> </ul> <p>Example: <code>2009-09-07T23:45:00Z</code> </p>",
          ),
        ),
      ]),
    ),
    UseLatestRestorableTime: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the DB instance is restored from the latest backup time. By default, the DB instance isn't restored from the latest backup time.</p> <p>Constraints: Can't be specified if the <code>RestoreTime</code> parameter is provided.</p>",
          ),
        ),
      ]),
    ),
    DBInstanceClass: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The compute and memory capacity of the Amazon RDS DB instance, for example db.m4.large. Not all DB instance classes are available in all Amazon Web Services Regions, or for all database engines. For the full list of DB instance classes, and availability for your engine, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.DBInstanceClass.html">DB Instance Class</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Default: The same DBInstanceClass as the original DB instance.</p>',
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
            '<p>The port number on which the database accepts connections.</p> <p>Constraints: Value must be <code>1150-65535</code> </p> <p>Default: The same port as the original DB instance.</p>',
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
            "<p>The Availability Zone (AZ) where the DB instance will be created.</p> <p>Default: A random, system-chosen Availability Zone.</p> <p>Constraint: You can't specify the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p> <p>Example: <code>us-east-1a</code> </p>",
          ),
        ),
      ]),
    ),
    DBSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DB subnet group name to use for the new instance.</p> <p>Constraints: If supplied, must match the name of an existing DBSubnetGroup.</p> <p>Example: <code>mydbsubnetgroup</code> </p>',
          ),
        ),
      ]),
    ),
    MultiAZ: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the DB instance is a Multi-AZ deployment.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraint: You can't specify the <code>AvailabilityZone</code> parameter if the DB instance is a Multi-AZ deployment.</p>",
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
            "<p>A value that indicates whether the DB instance is publicly accessible.</p> <p>When the DB cluster is publicly accessible, its Domain Name System (DNS) endpoint resolves to the private IP address from within the DB cluster's virtual private cloud (VPC). It resolves to the public IP address from outside of the DB cluster's VPC. Access to the DB cluster is ultimately controlled by the security group it uses. That public access isn't permitted if the security group assigned to the DB cluster doesn't permit it.</p> <p>When the DB instance isn't publicly accessible, it is an internal DB instance with a DNS name that resolves to a private IP address.</p> <p>For more information, see <a>CreateDBInstance</a>.</p>",
          ),
        ),
      ]),
    ),
    AutoMinorVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether minor version upgrades are applied automatically to the DB instance during the maintenance window.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    LicenseModel: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>License model information for the restored DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: Same as source.</p> <p>Valid values: <code>license-included</code> | <code>bring-your-own-license</code> | <code>general-public-license</code> </p>",
          ),
        ),
      ]),
    ),
    DBName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The database name for the restored DB instance.</p> <note> <p>This parameter isn't supported for the MySQL or MariaDB engines. It also doesn't apply to RDS Custom.</p> </note>",
          ),
        ),
      ]),
    ),
    Engine: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The database engine to use for the new instance.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Default: The same as source</p> <p>Constraint: Must be compatible with the engine of the source</p> <p>Valid Values:</p> <ul> <li> <p> <code>mariadb</code> </p> </li> <li> <p> <code>mysql</code> </p> </li> <li> <p> <code>oracle-ee</code> </p> </li> <li> <p> <code>oracle-ee-cdb</code> </p> </li> <li> <p> <code>oracle-se2</code> </p> </li> <li> <p> <code>oracle-se2-cdb</code> </p> </li> <li> <p> <code>postgres</code> </p> </li> <li> <p> <code>sqlserver-ee</code> </p> </li> <li> <p> <code>sqlserver-se</code> </p> </li> <li> <p> <code>sqlserver-ex</code> </p> </li> <li> <p> <code>sqlserver-web</code> </p> </li> </ul>",
          ),
        ),
      ]),
    ),
    Iops: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for the DB instance.</p> <p>Constraints: Must be an integer greater than 1000.</p> <p> <b>SQL Server</b> </p> <p>Setting the IOPS value for the SQL Server database engine isn't supported.</p>",
          ),
        ),
      ]),
    ),
    OptionGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the option group to be used for the restored DB instance.</p> <p>Permanent options, such as the TDE option for Oracle Advanced Security TDE, can't be removed from an option group, and that option group can't be removed from a DB instance after it is associated with a DB instance</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    CopyTagsToSnapshot: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether to copy all tags from the restored DB instance to snapshots of the DB instance. By default, tags are not copied.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagListSchema),
    StorageType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the storage type to be associated with the DB instance.</p> <p>Valid values: <code>gp2 | gp3 | io1 | standard</code> </p> <p>If you specify <code>io1</code> or <code>gp3</code>, you must also include a value for the <code>Iops</code> parameter.</p> <p>Default: <code>io1</code> if the <code>Iops</code> parameter is specified, otherwise <code>gp2</code> </p>',
          ),
        ),
      ]),
    ),
    TdeCredentialArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    TdeCredentialPassword: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The password for the given ARN from the key store in order to access the device.</p> <p>This setting doesn't apply to RDS Custom.</p>",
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
            "<p>A list of EC2 VPC security groups to associate with this DB instance.</p> <p>Default: The default EC2 VPC security group for the DB subnet group's VPC.</p>",
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specify the Active Directory directory ID to restore the DB instance in. Create the domain before running this command. Currently, you can create only the MySQL, Microsoft SQL Server, Oracle, and PostgreSQL DB instances in an Active Directory Domain.</p> <p>This setting doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/kerberos-authentication.html"> Kerberos Authentication</a> in the <i>Amazon RDS User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    DomainIAMRoleName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the IAM role to use when making API calls to the Directory Service.</p> <p>This setting doesn't apply to RDS Custom DB instances.</p>",
          ),
        ),
      ]),
    ),
    DomainFqdn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The fully qualified domain name (FQDN) of an Active Directory domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>mymanagedADtest.mymanagedAD.mydomain</code> </p>",
          ),
        ),
      ]),
    ),
    DomainOu: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Active Directory organizational unit for your DB instance to join.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the distinguished name format.</p> </li> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>OU=mymanagedADtestOU,DC=mymanagedADtest,DC=mymanagedAD,DC=mydomain</code> </p>",
          ),
        ),
      ]),
    ),
    DomainAuthSecretArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN for the Secrets Manager secret with the credentials for the user joining the domain.</p> <p>Constraints:</p> <ul> <li> <p>Can't be longer than 64 characters.</p> </li> </ul> <p>Example: <code>arn:aws:secretsmanager:region:account-number:secret:myselfmanagedADtestsecret-123456</code> </p>",
          ),
        ),
      ]),
    ),
    DomainDnsIps: v.optional(
      v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The IPv4 DNS IP addresses of your primary and secondary Active Directory domain controllers.</p> <p>Constraints:</p> <ul> <li> <p>Two IP addresses must be provided. If there isn't a secondary domain controller, use the IP address of the primary domain controller for both entries in the list.</p> </li> </ul> <p>Example: <code>123.124.125.126,234.235.236.237</code> </p>",
          ),
        ),
      ]),
    ),
    EnableIAMDatabaseAuthentication: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to enable mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts. By default, mapping isn\'t enabled.</p> <p>This setting doesn\'t apply to RDS Custom.</p> <p>For more information about IAM database authentication, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.IAMDBAuth.html"> IAM Database Authentication for MySQL and PostgreSQL</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
    ),
    EnableCloudwatchLogsExports: v.optional(
      v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of logs that the restored DB instance is to export to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          ),
        ),
      ]),
    ),
    ProcessorFeatures: v.optional(
      v.intersect([
        ProcessorFeatureListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    UseDefaultProcessorFeatures: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether the DB instance class of the DB instance uses its default processor features.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    DBParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the DB parameter group to associate with this DB instance.</p> <p>If you do not specify a value for <code>DBParameterGroupName</code>, then the default <code>DBParameterGroup</code> for the specified DB engine is used.</p> <p>This setting doesn't apply to RDS Custom.</p> <p>Constraints:</p> <ul> <li> <p>If supplied, must match the name of an existing DBParameterGroup.</p> </li> <li> <p>Must be 1 to 255 letters, numbers, or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    DeletionProtection: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether the DB instance has deletion protection enabled. The database can\'t be deleted when deletion protection is enabled. By default, deletion protection isn\'t enabled. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html"> Deleting a DB Instance</a>.',
          ),
        ),
      ]),
    ),
    SourceDbiResourceId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The resource ID of the source DB instance from which to restore.'),
        ),
      ]),
    ),
    MaxAllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The upper limit in gibibytes (GiB) to which Amazon RDS can automatically scale the storage of the DB instance.</p> <p>For more information about this setting, including limitations that apply to it, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.StorageTypes.html#USER_PIOPS.Autoscaling"> Managing capacity automatically with Amazon RDS storage autoscaling</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting doesn\'t apply to RDS Custom.</p>',
          ),
        ),
      ]),
    ),
    SourceDBInstanceAutomatedBackupsArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the replicated automated backups from which to restore, for example, <code>arn:aws:rds:useast-1:123456789012:auto-backup:ab-L2IJCEXJP7XQ7HOJ4SIEXAMPLE</code>.</p> <p>This setting doesn't apply to RDS Custom.</p>",
          ),
        ),
      ]),
    ),
    EnableCustomerOwnedIp: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that indicates whether to enable a customer-owned IP address (CoIP) for an RDS on Outposts DB instance.</p> <p>A <i>CoIP</i> provides local or external connectivity to resources in your Outpost subnets through your on-premises network. For some use cases, a CoIP can provide lower latency for connections to the DB instance from outside of its virtual private cloud (VPC) on your local network.</p> <p>This setting doesn\'t apply to RDS Custom.</p> <p>For more information about RDS on Outposts, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about CoIPs, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/routing.html#ip-addressing">Customer-owned IP addresses</a> in the <i>Amazon Web Services Outposts User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    CustomIamInstanceProfile: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The instance profile associated with the underlying Amazon EC2 instance of an RDS Custom DB instance. The instance profile must meet the following requirements:</p> <ul> <li> <p>The profile must exist in your account.</p> </li> <li> <p>The profile must have an IAM role that Amazon EC2 has permissions to assume.</p> </li> <li> <p>The instance profile name and the associated IAM role name must start with the prefix <code>AWSRDSCustom</code>.</p> </li> </ul> <p>For the list of permissions required for the IAM role, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-setup-orcl.html#custom-setup-orcl.iam-vpc"> Configure IAM and your VPC</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This setting is required for RDS Custom.</p>',
          ),
        ),
      ]),
    ),
    BackupTarget: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies where automated backups and manual snapshots are stored for the restored DB instance.</p> <p>Possible values are <code>outposts</code> (Amazon Web Services Outposts) and <code>region</code> (Amazon Web Services Region). The default is <code>region</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-on-outposts.html">Working with Amazon RDS on Amazon Web Services Outposts</a> in the <i>Amazon RDS User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    NetworkType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The network type of the DB instance.</p> <p>Valid values:</p> <ul> <li> <p> <code>IPV4</code> </p> </li> <li> <p> <code>DUAL</code> </p> </li> </ul> <p>The network type is determined by the <code>DBSubnetGroup</code> specified for the DB instance. A <code>DBSubnetGroup</code> can support only the IPv4 protocol or the IPv4 and the IPv6 protocols (<code>DUAL</code>).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.WorkingWithRDSInstanceinaVPC.html"> Working with a DB instance in a VPC</a> in the <i>Amazon RDS User Guide.</i> </p>',
          ),
        ),
      ]),
    ),
    StorageThroughput: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the storage throughput value for the DB instance.</p> <p>This setting doesn't apply to RDS Custom or Amazon Aurora.</p>",
          ),
        ),
      ]),
    ),
    AllocatedStorage: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of storage (in gibibytes) to allocate initially for the DB instance. Follow the allocation rules specified in <code>CreateDBInstance</code>.</p> <note> <p>Be sure to allocate enough storage for your new DB instance so that the restore operation can succeed. You can also allocate additional storage for future growth.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RestoreDBInstanceToPointInTimeMessageSchema = v.InferOutput<
  typeof RestoreDBInstanceToPointInTimeMessageSchema
>

export const RevokeDBSecurityGroupIngressMessageSchema = v.pipe(
  v.object({
    DBSecurityGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the DB security group to revoke ingress from.')),
    ]),
    CIDRIP: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The IP range to revoke access from. Must be a valid CIDR range. If <code>CIDRIP</code> is specified, <code>EC2SecurityGroupName</code>, <code>EC2SecurityGroupId</code> and <code>EC2SecurityGroupOwnerId</code> can't be provided.",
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
            'The name of the EC2 security group to revoke access from. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, EC2SecurityGroupOwnerId and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.',
          ),
        ),
      ]),
    ),
    EC2SecurityGroupId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The id of the EC2 security group to revoke access from. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, EC2SecurityGroupOwnerId and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.',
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
            "The Amazon Web Services account number of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> parameter. The Amazon Web Services access key ID isn't an acceptable value. For VPC DB security groups, <code>EC2SecurityGroupId</code> must be provided. Otherwise, EC2SecurityGroupOwnerId and either <code>EC2SecurityGroupName</code> or <code>EC2SecurityGroupId</code> must be provided.",
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RevokeDBSecurityGroupIngressMessageSchema = v.InferOutput<
  typeof RevokeDBSecurityGroupIngressMessageSchema
>

export const StartActivityStreamRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the DB cluster, for example, <code>arn:aws:rds:us-east-1:12345667890:cluster:das-cluster</code>.',
      ),
    ),
  ]),
  Mode: v.intersect([
    ActivityStreamModeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the mode of the database activity stream. Database events such as a change or access generate an activity stream event. The database session can handle these events either synchronously or asynchronously.',
      ),
    ),
  ]),
  KmsKeyId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services KMS key identifier for encrypting messages in the database activity stream. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.',
      ),
    ),
  ]),
  ApplyImmediately: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether or not the database activity stream is to start as soon as possible, regardless of the maintenance window for the database.',
        ),
      ),
    ]),
  ),
  EngineNativeAuditFieldsIncluded: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the database activity stream includes engine-native audit fields. This option applies to an Oracle or Microsoft SQL Server DB instance. By default, no engine-native audit fields are included.',
        ),
      ),
    ]),
  ),
})

export type StartActivityStreamRequestSchema = v.InferOutput<
  typeof StartActivityStreamRequestSchema
>

export const StartDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB cluster identifier of the Amazon Aurora DB cluster to be started. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
})

export type StartDBClusterMessageSchema = v.InferOutput<typeof StartDBClusterMessageSchema>

export const StartDBInstanceAutomatedBackupsReplicationMessageSchema = v.object({
  SourceDBInstanceArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the source DB instance for the replicated automated backups, for example, <code>arn:aws:rds:us-west-2:123456789012:db:mydatabase</code>.',
      ),
    ),
  ]),
  BackupRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(v.any(), v.description('The retention period for the replicated automated backups.')),
    ]),
  ),
  KmsKeyId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services KMS key identifier for encryption of the replicated automated backups. The KMS key ID is the Amazon Resource Name (ARN) for the KMS encryption key in the destination Amazon Web Services Region, for example, <code>arn:aws:kms:us-east-1:123456789012:key/AKIAIOSFODNN7EXAMPLE</code>.',
        ),
      ),
    ]),
  ),
  PreSignedUrl: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>In an Amazon Web Services GovCloud (US) Region, an URL that contains a Signature Version 4 signed request for the <code>StartDBInstanceAutomatedBackupsReplication</code> operation to call in the Amazon Web Services Region of the source DB instance. The presigned URL must be a valid request for the <code>StartDBInstanceAutomatedBackupsReplication</code> API operation that can run in the Amazon Web Services Region that contains the source DB instance.</p> <p>This setting applies only to Amazon Web Services GovCloud (US) Regions. It\'s ignored in other Amazon Web Services Regions.</p> <p>To learn how to generate a Signature Version 4 signed request, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/sigv4-query-string-auth.html"> Authenticating Requests: Using Query Parameters (Amazon Web Services Signature Version 4)</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html"> Signature Version 4 Signing Process</a>.</p> <note> <p>If you are using an Amazon Web Services SDK tool or the CLI, you can specify <code>SourceRegion</code> (or <code>--source-region</code> for the CLI) instead of specifying <code>PreSignedUrl</code> manually. Specifying <code>SourceRegion</code> autogenerates a presigned URL that is a valid request for the operation that can run in the source Amazon Web Services Region.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type StartDBInstanceAutomatedBackupsReplicationMessageSchema = v.InferOutput<
  typeof StartDBInstanceAutomatedBackupsReplicationMessageSchema
>

export const StartDBInstanceMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The user-supplied instance identifier.')),
  ]),
})

export type StartDBInstanceMessageSchema = v.InferOutput<typeof StartDBInstanceMessageSchema>

export const StartExportTaskMessageSchema = v.object({
  ExportTaskIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "A unique identifier for the export task. This ID isn't an identifier for the Amazon S3 bucket where the data is to be exported.",
      ),
    ),
  ]),
  SourceArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the snapshot or cluster to export to Amazon S3.',
      ),
    ),
  ]),
  S3BucketName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the Amazon S3 bucket to export the snapshot or cluster data to.'),
    ),
  ]),
  IamRoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the IAM role to use for writing to the Amazon S3 bucket when exporting a snapshot or cluster.</p> <p>In the IAM policy attached to your IAM role, include the following required actions to allow the transfer of files from Amazon RDS or Amazon Aurora to an S3 bucket:</p> <ul> <li> <p>s3:PutObject*</p> </li> <li> <p>s3:GetObject*</p> </li> <li> <p>s3:ListBucket</p> </li> <li> <p>s3:DeleteObject*</p> </li> <li> <p>s3:GetBucketLocation </p> </li> </ul> <p>In the policy, include the resources to identify the S3 bucket and objects in the bucket. The following list of resources shows the Amazon Resource Name (ARN) format for accessing S3:</p> <ul> <li> <p> <code>arn:aws:s3:::<i>your-s3-bucket</i> </code> </p> </li> <li> <p> <code>arn:aws:s3:::<i>your-s3-bucket</i>/*</code> </p> </li> </ul>',
      ),
    ),
  ]),
  KmsKeyId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the Amazon Web Services KMS key to use to encrypt the data exported to Amazon S3. The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key. The caller of this operation must be authorized to run the following operations. These can be set in the Amazon Web Services KMS key policy:</p> <ul> <li> <p>kms:Encrypt</p> </li> <li> <p>kms:Decrypt</p> </li> <li> <p>kms:GenerateDataKey</p> </li> <li> <p>kms:GenerateDataKeyWithoutPlaintext</p> </li> <li> <p>kms:ReEncryptFrom</p> </li> <li> <p>kms:ReEncryptTo</p> </li> <li> <p>kms:CreateGrant</p> </li> <li> <p>kms:DescribeKey</p> </li> <li> <p>kms:RetireGrant</p> </li> </ul>',
      ),
    ),
  ]),
  S3Prefix: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 bucket prefix to use as the file name and path of the exported data.',
        ),
      ),
    ]),
  ),
  ExportOnly: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The data to be exported from the snapshot or cluster. If this parameter is not provided, all of the data is exported. Valid values are the following:</p> <ul> <li> <p> <code>database</code> - Export all the data from a specified database.</p> </li> <li> <p> <code>database.table</code> <i>table-name</i> - Export a table of the snapshot or cluster. This format is valid only for RDS for MySQL, RDS for MariaDB, and Aurora MySQL.</p> </li> <li> <p> <code>database.schema</code> <i>schema-name</i> - Export a database schema of the snapshot or cluster. This format is valid only for RDS for PostgreSQL and Aurora PostgreSQL.</p> </li> <li> <p> <code>database.schema.table</code> <i>table-name</i> - Export a table of the database schema. This format is valid only for RDS for PostgreSQL and Aurora PostgreSQL.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type StartExportTaskMessageSchema = v.InferOutput<typeof StartExportTaskMessageSchema>

export const StopActivityStreamRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the DB cluster for the database activity stream. For example, <code>arn:aws:rds:us-east-1:12345667890:cluster:das-cluster</code>.',
      ),
    ),
  ]),
  ApplyImmediately: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether or not the database activity stream is to stop as soon as possible, regardless of the maintenance window for the database.',
        ),
      ),
    ]),
  ),
})

export type StopActivityStreamRequestSchema = v.InferOutput<typeof StopActivityStreamRequestSchema>

export const StopDBClusterMessageSchema = v.object({
  DBClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The DB cluster identifier of the Amazon Aurora DB cluster to be stopped. This parameter is stored as a lowercase string.',
      ),
    ),
  ]),
})

export type StopDBClusterMessageSchema = v.InferOutput<typeof StopDBClusterMessageSchema>

export const StopDBInstanceAutomatedBackupsReplicationMessageSchema = v.object({
  SourceDBInstanceArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the source DB instance for which to stop replicating automate backups, for example, <code>arn:aws:rds:us-west-2:123456789012:db:mydatabase</code>.',
      ),
    ),
  ]),
})

export type StopDBInstanceAutomatedBackupsReplicationMessageSchema = v.InferOutput<
  typeof StopDBInstanceAutomatedBackupsReplicationMessageSchema
>

export const StopDBInstanceMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The user-supplied instance identifier.')),
  ]),
  DBSnapshotIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user-supplied instance identifier of the DB Snapshot created immediately before the DB instance is stopped.',
        ),
      ),
    ]),
  ),
})

export type StopDBInstanceMessageSchema = v.InferOutput<typeof StopDBInstanceMessageSchema>

export const SwitchoverTimeoutSchema = v.pipe(v.number(), v.integer(), v.minValue(30))

export type SwitchoverTimeoutSchema = v.InferOutput<typeof SwitchoverTimeoutSchema>

export const SwitchoverBlueGreenDeploymentRequestSchema = v.object({
  BlueGreenDeploymentIdentifier: v.intersect([
    BlueGreenDeploymentIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier of the blue/green deployment.</p> <p>Constraints:</p> <ul> <li> <p>Must match an existing blue/green deployment identifier.</p> </li> </ul>',
      ),
    ),
  ]),
  SwitchoverTimeout: v.optional(
    v.intersect([
      SwitchoverTimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The amount of time, in seconds, for the switchover to complete.</p> <p>Default: 300</p> <p>If the switchover takes longer than the specified duration, then any changes are rolled back, and no changes are made to the environments.</p>',
        ),
      ),
    ]),
  ),
})

export type SwitchoverBlueGreenDeploymentRequestSchema = v.InferOutput<
  typeof SwitchoverBlueGreenDeploymentRequestSchema
>

export const SwitchoverReadReplicaMessageSchema = v.object({
  DBInstanceIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The DB instance identifier of the current standby database. This value is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must match the identiﬁer of an existing Oracle read replica DB instance.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type SwitchoverReadReplicaMessageSchema = v.InferOutput<
  typeof SwitchoverReadReplicaMessageSchema
>
