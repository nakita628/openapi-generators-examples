import * as v from 'valibot'

export const AcceptAdministratorInvitationResponseSchema = v.partial(v.object({}))

export type AcceptAdministratorInvitationResponseSchema = v.InferOutput<
  typeof AcceptAdministratorInvitationResponseSchema
>

export const BadRequestExceptionSchema = v.any()

export type BadRequestExceptionSchema = v.InferOutput<typeof BadRequestExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorExceptionSchema = v.InferOutput<
  typeof InternalServerErrorExceptionSchema
>

export const AcceptInvitationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('This output is deprecated, use AcceptAdministratorInvitationResponse instead'),
  v.metadata({ deprecated: true }),
)

export type AcceptInvitationResponseSchema = v.InferOutput<typeof AcceptInvitationResponseSchema>

export const ArchiveFindingsResponseSchema = v.partial(v.object({}))

export type ArchiveFindingsResponseSchema = v.InferOutput<typeof ArchiveFindingsResponseSchema>

export const FindingIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type FindingIdSchema = v.InferOutput<typeof FindingIdSchema>

export const DetectorIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type DetectorIdSchema = v.InferOutput<typeof DetectorIdSchema>

export const DataSourceStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type DataSourceStatusSchema = v.InferOutput<typeof DataSourceStatusSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const EbsVolumesResultSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        DataSourceStatusSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether scanning EBS volumes is enabled as a data source.'),
        ),
      ]),
      Reason: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the reason why scanning EBS volumes (Malware Protection) was not enabled as a data source.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the configuration of scanning EBS volumes as a data source.'),
)

export type EbsVolumesResultSchema = v.InferOutput<typeof EbsVolumesResultSchema>

export const ScanEc2InstanceWithFindingsResultSchema = v.pipe(
  v.partial(
    v.object({
      EbsVolumes: v.intersect([
        EbsVolumesResultSchema,
        v.pipe(
          v.any(),
          v.description('Describes the configuration of scanning EBS volumes as a data source.'),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information on the status of whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  ),
)

export type ScanEc2InstanceWithFindingsResultSchema = v.InferOutput<
  typeof ScanEc2InstanceWithFindingsResultSchema
>

export const MalwareProtectionConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      ScanEc2InstanceWithFindings: v.intersect([
        ScanEc2InstanceWithFindingsResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the configuration of Malware Protection for EC2 instances with findings.',
          ),
        ),
      ]),
      ServiceRole: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The GuardDuty Malware Protection service role.')),
      ]),
    }),
  ),
  v.description(
    'An object that contains information on the status of all Malware Protection data sources.',
  ),
)

export type MalwareProtectionConfigurationResultSchema = v.InferOutput<
  typeof MalwareProtectionConfigurationResultSchema
>

export const UnprocessedDataSourcesResultSchema = v.pipe(
  v.partial(
    v.object({
      MalwareProtection: v.intersect([MalwareProtectionConfigurationResultSchema, v.any()]),
    }),
  ),
  v.description("Specifies the names of the data sources that couldn't be enabled."),
)

export type UnprocessedDataSourcesResultSchema = v.InferOutput<
  typeof UnprocessedDataSourcesResultSchema
>

export const CreateDetectorResponseSchema = v.partial(
  v.object({
    DetectorId: v.intersect([
      DetectorIdSchema,
      v.pipe(v.any(), v.description('The unique ID of the created detector.')),
    ]),
    UnprocessedDataSources: v.intersect([
      UnprocessedDataSourcesResultSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the data sources that couldn't be enabled when GuardDuty was enabled for the first time.",
        ),
      ),
    ]),
  }),
)

export type CreateDetectorResponseSchema = v.InferOutput<typeof CreateDetectorResponseSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const S3LogsConfigurationSchema = v.pipe(
  v.object({
    Enable: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description(' The status of S3 data event logs as a data source.')),
    ]),
  }),
  v.description('Describes whether S3 data event logs will be enabled as a data source.'),
)

export type S3LogsConfigurationSchema = v.InferOutput<typeof S3LogsConfigurationSchema>

export const KubernetesAuditLogsConfigurationSchema = v.pipe(
  v.object({
    Enable: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('The status of Kubernetes audit logs as a data source.')),
    ]),
  }),
  v.description('Describes whether Kubernetes audit logs are enabled as a data source.'),
)

export type KubernetesAuditLogsConfigurationSchema = v.InferOutput<
  typeof KubernetesAuditLogsConfigurationSchema
>

export const KubernetesConfigurationSchema = v.pipe(
  v.object({
    AuditLogs: v.intersect([
      KubernetesAuditLogsConfigurationSchema,
      v.pipe(v.any(), v.description('The status of Kubernetes audit logs as a data source.')),
    ]),
  }),
  v.description('Describes whether any Kubernetes data sources are enabled.'),
)

export type KubernetesConfigurationSchema = v.InferOutput<typeof KubernetesConfigurationSchema>

export const ScanEc2InstanceWithFindingsSchema = v.pipe(
  v.partial(
    v.object({
      EbsVolumes: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Describes the configuration for scanning EBS volumes as data source.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes whether Malware Protection for EC2 instances with findings will be enabled as a data source.',
  ),
)

export type ScanEc2InstanceWithFindingsSchema = v.InferOutput<
  typeof ScanEc2InstanceWithFindingsSchema
>

export const MalwareProtectionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ScanEc2InstanceWithFindings: v.intersect([
        ScanEc2InstanceWithFindingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the configuration of Malware Protection for EC2 instances with findings.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes whether Malware Protection will be enabled as a data source.'),
)

export type MalwareProtectionConfigurationSchema = v.InferOutput<
  typeof MalwareProtectionConfigurationSchema
>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const DetectorFeatureSchema = v.picklist([
  'S3_DATA_EVENTS',
  'EKS_AUDIT_LOGS',
  'EBS_MALWARE_PROTECTION',
  'RDS_LOGIN_EVENTS',
  'EKS_RUNTIME_MONITORING',
  'LAMBDA_NETWORK_LOGS',
])

export type DetectorFeatureSchema = v.InferOutput<typeof DetectorFeatureSchema>

export const FeatureStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type FeatureStatusSchema = v.InferOutput<typeof FeatureStatusSchema>

export const FeatureAdditionalConfigurationSchema = v.literal('EKS_ADDON_MANAGEMENT')

export type FeatureAdditionalConfigurationSchema = v.InferOutput<
  typeof FeatureAdditionalConfigurationSchema
>

export const DetectorAdditionalConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        FeatureAdditionalConfigurationSchema,
        v.pipe(v.any(), v.description('Name of the additional configuration.')),
      ]),
      Status: v.intersect([
        FeatureStatusSchema,
        v.pipe(v.any(), v.description('Status of the additional configuration.')),
      ]),
    }),
  ),
  v.description(
    'Information about the additional configuration for a feature in your GuardDuty account.',
  ),
)

export type DetectorAdditionalConfigurationSchema = v.InferOutput<
  typeof DetectorAdditionalConfigurationSchema
>

export const DetectorAdditionalConfigurationsSchema = v.array(DetectorAdditionalConfigurationSchema)

export type DetectorAdditionalConfigurationsSchema = v.InferOutput<
  typeof DetectorAdditionalConfigurationsSchema
>

export const DetectorFeatureConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DetectorFeatureSchema,
        v.pipe(v.any(), v.description('The name of the feature.')),
      ]),
      Status: v.intersect([
        FeatureStatusSchema,
        v.pipe(v.any(), v.description('The status of the feature.')),
      ]),
      AdditionalConfiguration: v.intersect([
        DetectorAdditionalConfigurationsSchema,
        v.pipe(v.any(), v.description('Additional configuration for a resource.')),
      ]),
    }),
  ),
  v.description('Contains information about a GuardDuty feature.'),
)

export type DetectorFeatureConfigurationSchema = v.InferOutput<
  typeof DetectorFeatureConfigurationSchema
>

export const FilterNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(64))

export type FilterNameSchema = v.InferOutput<typeof FilterNameSchema>

export const CreateFilterResponseSchema = v.object({
  Name: v.intersect([
    FilterNameSchema,
    v.pipe(v.any(), v.description('The name of the successfully created filter.')),
  ]),
})

export type CreateFilterResponseSchema = v.InferOutput<typeof CreateFilterResponseSchema>

export const EqSchema = v.array(StringSchema)

export type EqSchema = v.InferOutput<typeof EqSchema>

export const NeqSchema = v.array(StringSchema)

export type NeqSchema = v.InferOutput<typeof NeqSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const EqualsSchema = v.array(StringSchema)

export type EqualsSchema = v.InferOutput<typeof EqualsSchema>

export const NotEqualsSchema = v.array(StringSchema)

export type NotEqualsSchema = v.InferOutput<typeof NotEqualsSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const ConditionSchema = v.pipe(
  v.partial(
    v.object({
      Eq: v.intersect([
        EqSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the <i>equal</i> condition to be applied to a single field when querying for findings.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Neq: v.intersect([
        NeqSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the <i>not equal</i> condition to be applied to a single field when querying for findings.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Gt: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Gte: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Lt: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Lte: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Equals: v.intersect([
        EqualsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for findings.',
          ),
        ),
      ]),
      NotEquals: v.intersect([
        NotEqualsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>not equal</i> <b/> condition to be applied to a single field when querying for findings.',
          ),
        ),
      ]),
      GreaterThan: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>greater than</i> condition to be applied to a single field when querying for findings.',
          ),
        ),
      ]),
      GreaterThanOrEqual: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>greater than or equal</i> condition to be applied to a single field when querying for findings.',
          ),
        ),
      ]),
      LessThan: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>less than</i> condition to be applied to a single field when querying for findings.',
          ),
        ),
      ]),
      LessThanOrEqual: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>less than or equal</i> condition to be applied to a single field when querying for findings.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the condition.'),
)

export type ConditionSchema = v.InferOutput<typeof ConditionSchema>

export const CriterionSchema = v.record(v.string(), ConditionSchema)

export type CriterionSchema = v.InferOutput<typeof CriterionSchema>

export const CreateIPSetResponseSchema = v.object({
  IpSetId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The ID of the IPSet resource.')),
  ]),
})

export type CreateIPSetResponseSchema = v.InferOutput<typeof CreateIPSetResponseSchema>

export const AccountIdSchema = v.pipe(v.string(), v.codePoints(12))

export type AccountIdSchema = v.InferOutput<typeof AccountIdSchema>

export const UnprocessedAccountSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
    ]),
    Result: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("A reason why the account hasn't been processed.")),
    ]),
  }),
  v.description("Contains information about the accounts that weren't processed."),
)

export type UnprocessedAccountSchema = v.InferOutput<typeof UnprocessedAccountSchema>

export const UnprocessedAccountsSchema = v.pipe(
  v.array(UnprocessedAccountSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type UnprocessedAccountsSchema = v.InferOutput<typeof UnprocessedAccountsSchema>

export const CreateMembersResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects that include the <code>accountIds</code> of the unprocessed accounts and a result string that explains why each was unprocessed.',
      ),
    ),
  ]),
})

export type CreateMembersResponseSchema = v.InferOutput<typeof CreateMembersResponseSchema>

export const EmailSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type EmailSchema = v.InferOutput<typeof EmailSchema>

export const AccountDetailSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The member account ID.')),
    ]),
    Email: v.intersect([
      EmailSchema,
      v.pipe(v.any(), v.description('The email address of the member account.')),
    ]),
  }),
  v.description('Contains information about the account.'),
)

export type AccountDetailSchema = v.InferOutput<typeof AccountDetailSchema>

export const CreatePublishingDestinationResponseSchema = v.object({
  DestinationId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The ID of the publishing destination that is created.')),
  ]),
})

export type CreatePublishingDestinationResponseSchema = v.InferOutput<
  typeof CreatePublishingDestinationResponseSchema
>

export const CreateSampleFindingsResponseSchema = v.partial(v.object({}))

export type CreateSampleFindingsResponseSchema = v.InferOutput<
  typeof CreateSampleFindingsResponseSchema
>

export const FindingTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))

export type FindingTypeSchema = v.InferOutput<typeof FindingTypeSchema>

export const CreateThreatIntelSetResponseSchema = v.object({
  ThreatIntelSetId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The ID of the ThreatIntelSet resource.')),
  ]),
})

export type CreateThreatIntelSetResponseSchema = v.InferOutput<
  typeof CreateThreatIntelSetResponseSchema
>

export const DeclineInvitationsResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      ),
    ),
  ]),
})

export type DeclineInvitationsResponseSchema = v.InferOutput<
  typeof DeclineInvitationsResponseSchema
>

export const DeleteDetectorResponseSchema = v.partial(v.object({}))

export type DeleteDetectorResponseSchema = v.InferOutput<typeof DeleteDetectorResponseSchema>

export const DeleteFilterResponseSchema = v.partial(v.object({}))

export type DeleteFilterResponseSchema = v.InferOutput<typeof DeleteFilterResponseSchema>

export const DeleteIPSetResponseSchema = v.partial(v.object({}))

export type DeleteIPSetResponseSchema = v.InferOutput<typeof DeleteIPSetResponseSchema>

export const DeleteInvitationsResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      ),
    ),
  ]),
})

export type DeleteInvitationsResponseSchema = v.InferOutput<typeof DeleteInvitationsResponseSchema>

export const DeleteMembersResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(v.any(), v.description('The accounts that could not be processed.')),
  ]),
})

export type DeleteMembersResponseSchema = v.InferOutput<typeof DeleteMembersResponseSchema>

export const DeletePublishingDestinationResponseSchema = v.partial(v.object({}))

export type DeletePublishingDestinationResponseSchema = v.InferOutput<
  typeof DeletePublishingDestinationResponseSchema
>

export const DeleteThreatIntelSetResponseSchema = v.partial(v.object({}))

export type DeleteThreatIntelSetResponseSchema = v.InferOutput<
  typeof DeleteThreatIntelSetResponseSchema
>

export const NonEmptyStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type NonEmptyStringSchema = v.InferOutput<typeof NonEmptyStringSchema>

export const ScanStatusSchema = v.picklist(['RUNNING', 'COMPLETED', 'FAILED'])

export type ScanStatusSchema = v.InferOutput<typeof ScanStatusSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const TriggerDetailsSchema = v.pipe(
  v.partial(
    v.object({
      GuardDutyFindingId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the GuardDuty finding that triggered the malware scan.'),
        ),
      ]),
      Description: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The description of the scan trigger.')),
      ]),
    }),
  ),
  v.description('Represents the reason the scan was triggered.'),
)

export type TriggerDetailsSchema = v.InferOutput<typeof TriggerDetailsSchema>

export const InstanceArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov):[a-z]+:[a-z]+(-[0-9]+|-[a-z]+)+:([0-9]{12}):[a-z\-]+\/[a-zA-Z0-9]*$/,
  ),
)

export type InstanceArnSchema = v.InferOutput<typeof InstanceArnSchema>

export const ResourceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      InstanceArn: v.intersect([
        InstanceArnSchema,
        v.pipe(v.any(), v.description('InstanceArn that was scanned in the scan entry.')),
      ]),
    }),
  ),
  v.description('Represents the resources that were scanned in the scan entry.'),
)

export type ResourceDetailsSchema = v.InferOutput<typeof ResourceDetailsSchema>

export const ScanResultSchema = v.picklist(['CLEAN', 'INFECTED'])

export type ScanResultSchema = v.InferOutput<typeof ScanResultSchema>

export const ScanResultDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ScanResult: v.intersect([
        ScanResultSchema,
        v.pipe(v.any(), v.description('An enum value representing possible scan results.')),
      ]),
    }),
  ),
  v.description('Represents the result of the scan.'),
)

export type ScanResultDetailsSchema = v.InferOutput<typeof ScanResultDetailsSchema>

export const PositiveLongSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type PositiveLongSchema = v.InferOutput<typeof PositiveLongSchema>

export const VolumeDetailSchema = v.pipe(
  v.partial(
    v.object({
      VolumeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('EBS volume Arn information.')),
      ]),
      VolumeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The EBS volume type.')),
      ]),
      DeviceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The device name for the EBS volume.')),
      ]),
      VolumeSizeInGB: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('EBS volume size in GB.')),
      ]),
      EncryptionType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('EBS volume encryption type.')),
      ]),
      SnapshotArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Snapshot Arn of the EBS volume.')),
      ]),
      KmsKeyArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('KMS key Arn used to encrypt the EBS volume.')),
      ]),
    }),
  ),
  v.description('Contains EBS volume details.'),
)

export type VolumeDetailSchema = v.InferOutput<typeof VolumeDetailSchema>

export const VolumeDetailsSchema = v.array(VolumeDetailSchema)

export type VolumeDetailsSchema = v.InferOutput<typeof VolumeDetailsSchema>

export const ScanSchema = v.pipe(
  v.partial(
    v.object({
      DetectorId: v.intersect([
        DetectorIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique ID of the detector that the request is associated with.'),
        ),
      ]),
      AdminDetectorId: v.intersect([
        DetectorIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique detector ID of the administrator account that the request is associated with. Note that this value will be the same as the one used for <code>DetectorId</code> if the account is an administrator.',
          ),
        ),
      ]),
      ScanId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The unique scan ID associated with a scan entry.')),
      ]),
      ScanStatus: v.intersect([
        ScanStatusSchema,
        v.pipe(v.any(), v.description('An enum value representing possible scan statuses.')),
      ]),
      FailureReason: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('Represents the reason for FAILED scan status.')),
      ]),
      ScanStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of when the scan was triggered.')),
      ]),
      ScanEndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp of when the scan was finished.')),
      ]),
      TriggerDetails: v.intersect([
        TriggerDetailsSchema,
        v.pipe(v.any(), v.description('Specifies the reason why the scan was initiated.')),
      ]),
      ResourceDetails: v.intersect([
        ResourceDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Represents the resources that were scanned in the scan entry.'),
        ),
      ]),
      ScanResultDetails: v.intersect([
        ScanResultDetailsSchema,
        v.pipe(v.any(), v.description('Represents the result of the scan.')),
      ]),
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The ID for the account that belongs to the scan.')),
      ]),
      TotalBytes: v.intersect([
        PositiveLongSchema,
        v.pipe(v.any(), v.description('Represents total bytes that were scanned.')),
      ]),
      FileCount: v.intersect([
        PositiveLongSchema,
        v.pipe(v.any(), v.description('Represents the number of files that were scanned.')),
      ]),
      AttachedVolumes: v.intersect([
        VolumeDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of volumes that were attached to the original instance to be scanned.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about a malware scan.'),
)

export type ScanSchema = v.InferOutput<typeof ScanSchema>

export const ScansSchema = v.array(ScanSchema)

export type ScansSchema = v.InferOutput<typeof ScansSchema>

export const DescribeMalwareScansResponseSchema = v.object({
  Scans: v.intersect([
    ScansSchema,
    v.pipe(v.any(), v.description('Contains information about malware scans.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  ),
})

export type DescribeMalwareScansResponseSchema = v.InferOutput<
  typeof DescribeMalwareScansResponseSchema
>

export const CriterionKeySchema = v.picklist([
  'EC2_INSTANCE_ARN',
  'SCAN_ID',
  'ACCOUNT_ID',
  'GUARDDUTY_FINDING_ID',
  'SCAN_START_TIME',
  'SCAN_STATUS',
])

export type CriterionKeySchema = v.InferOutput<typeof CriterionKeySchema>

export const LongValueSchema = v.pipe(v.number(), v.integer())

export type LongValueSchema = v.InferOutput<typeof LongValueSchema>

export const FilterConditionSchema = v.pipe(
  v.partial(
    v.object({
      EqualsValue: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents an <i>equal</i> <b/> condition to be applied to a single field when querying for scan entries.',
          ),
        ),
      ]),
      GreaterThan: v.intersect([
        LongValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>greater than</i> condition to be applied to a single field when querying for scan entries.',
          ),
        ),
      ]),
      LessThan: v.intersect([
        LongValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a <i>less than</i> condition to be applied to a single field when querying for scan entries.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the condition.'),
)

export type FilterConditionSchema = v.InferOutput<typeof FilterConditionSchema>

export const FilterCriterionSchema = v.pipe(
  v.partial(
    v.object({
      CriterionKey: v.intersect([
        CriterionKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'An enum value representing possible scan properties to match with given scan entries.',
          ),
        ),
      ]),
      FilterCondition: v.intersect([
        FilterConditionSchema,
        v.pipe(v.any(), v.description('Contains information about the condition.')),
      ]),
    }),
  ),
  v.description(
    'Represents a condition that when matched will be added to the response of the operation. Irrespective of using any filter criteria, an administrator account can view the scan entries for all of its member accounts. However, each member account can view the scan entries only for their own account.',
  ),
)

export type FilterCriterionSchema = v.InferOutput<typeof FilterCriterionSchema>

export const FilterCriterionListSchema = v.pipe(
  v.array(FilterCriterionSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type FilterCriterionListSchema = v.InferOutput<typeof FilterCriterionListSchema>

export const OrderBySchema = v.picklist(['ASC', 'DESC'])

export type OrderBySchema = v.InferOutput<typeof OrderBySchema>

export const OrganizationS3LogsConfigurationResultSchema = v.pipe(
  v.object({
    AutoEnable: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
        ),
      ),
    ]),
  }),
  v.description(
    'The current configuration of S3 data event logs as a data source for the organization.',
  ),
)

export type OrganizationS3LogsConfigurationResultSchema = v.InferOutput<
  typeof OrganizationS3LogsConfigurationResultSchema
>

export const OrganizationKubernetesAuditLogsConfigurationResultSchema = v.pipe(
  v.object({
    AutoEnable: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
        ),
      ),
    ]),
  }),
  v.description(
    'The current configuration of Kubernetes audit logs as a data source for the organization.',
  ),
)

export type OrganizationKubernetesAuditLogsConfigurationResultSchema = v.InferOutput<
  typeof OrganizationKubernetesAuditLogsConfigurationResultSchema
>

export const OrganizationKubernetesConfigurationResultSchema = v.pipe(
  v.object({
    AuditLogs: v.intersect([
      OrganizationKubernetesAuditLogsConfigurationResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current configuration of Kubernetes audit logs as a data source for the organization.',
        ),
      ),
    ]),
  }),
  v.description('The current configuration of all Kubernetes data sources for the organization.'),
)

export type OrganizationKubernetesConfigurationResultSchema = v.InferOutput<
  typeof OrganizationKubernetesConfigurationResultSchema
>

export const OrganizationEbsVolumesResultSchema = v.pipe(
  v.partial(
    v.object({
      AutoEnable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the status of whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information on the status of whether EBS volumes scanning will be enabled as a data source for an organization.',
  ),
)

export type OrganizationEbsVolumesResultSchema = v.InferOutput<
  typeof OrganizationEbsVolumesResultSchema
>

export const OrganizationScanEc2InstanceWithFindingsResultSchema = v.pipe(
  v.partial(
    v.object({
      EbsVolumes: v.intersect([
        OrganizationEbsVolumesResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the configuration for scanning EBS volumes for an organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information on the status of scanning EC2 instances with findings for an organization.',
  ),
)

export type OrganizationScanEc2InstanceWithFindingsResultSchema = v.InferOutput<
  typeof OrganizationScanEc2InstanceWithFindingsResultSchema
>

export const OrganizationMalwareProtectionConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      ScanEc2InstanceWithFindings: v.intersect([
        OrganizationScanEc2InstanceWithFindingsResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the configuration for scanning EC2 instances with findings for an organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information on the status of all Malware Protection data source for an organization.',
  ),
)

export type OrganizationMalwareProtectionConfigurationResultSchema = v.InferOutput<
  typeof OrganizationMalwareProtectionConfigurationResultSchema
>

export const OrganizationDataSourceConfigurationsResultSchema = v.pipe(
  v.object({
    S3Logs: v.intersect([
      OrganizationS3LogsConfigurationResultSchema,
      v.pipe(
        v.any(),
        v.description('Describes whether S3 data event logs are enabled as a data source.'),
      ),
    ]),
    Kubernetes: v.optional(
      v.intersect([
        OrganizationKubernetesConfigurationResultSchema,
        v.pipe(v.any(), v.description('Describes the configuration of Kubernetes data sources.')),
      ]),
    ),
    MalwareProtection: v.optional(
      v.intersect([
        OrganizationMalwareProtectionConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the configuration of Malware Protection data source for an organization.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object that contains information on which data sources are automatically enabled for new members within the organization.',
  ),
)

export type OrganizationDataSourceConfigurationsResultSchema = v.InferOutput<
  typeof OrganizationDataSourceConfigurationsResultSchema
>

export const OrgFeatureSchema = v.picklist([
  'S3_DATA_EVENTS',
  'EKS_AUDIT_LOGS',
  'EBS_MALWARE_PROTECTION',
  'RDS_LOGIN_EVENTS',
  'EKS_RUNTIME_MONITORING',
  'LAMBDA_NETWORK_LOGS',
])

export type OrgFeatureSchema = v.InferOutput<typeof OrgFeatureSchema>

export const OrgFeatureStatusSchema = v.picklist(['NEW', 'NONE'])

export type OrgFeatureStatusSchema = v.InferOutput<typeof OrgFeatureStatusSchema>

export const OrgFeatureAdditionalConfigurationSchema = v.literal('EKS_ADDON_MANAGEMENT')

export type OrgFeatureAdditionalConfigurationSchema = v.InferOutput<
  typeof OrgFeatureAdditionalConfigurationSchema
>

export const OrganizationAdditionalConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OrgFeatureAdditionalConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the additional configuration that is configured for the member accounts within the organization.',
          ),
        ),
      ]),
      AutoEnable: v.intersect([
        OrgFeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes how The status of the additional configuration that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of additional configuration which will be configured for the organization.',
  ),
)

export type OrganizationAdditionalConfigurationResultSchema = v.InferOutput<
  typeof OrganizationAdditionalConfigurationResultSchema
>

export const OrganizationAdditionalConfigurationResultsSchema = v.array(
  OrganizationAdditionalConfigurationResultSchema,
)

export type OrganizationAdditionalConfigurationResultsSchema = v.InferOutput<
  typeof OrganizationAdditionalConfigurationResultsSchema
>

export const OrganizationFeatureConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OrgFeatureSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the feature that is configured for the member accounts within the organization.',
          ),
        ),
      ]),
      AutoEnable: v.intersect([
        OrgFeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes how The status of the feature that are configured for the member accounts within the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NEW</code>, a feature will be configured for only the new accounts when they join the organization.</p> <p>If you set <code>AutoEnable</code> to <code>NONE</code>, no feature will be configured for the accounts when they join the organization.</p>',
          ),
        ),
      ]),
      AdditionalConfiguration: v.intersect([
        OrganizationAdditionalConfigurationResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The additional configuration that is configured for the member accounts within the organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A list of features which will be configured for the organization.'),
)

export type OrganizationFeatureConfigurationResultSchema = v.InferOutput<
  typeof OrganizationFeatureConfigurationResultSchema
>

export const OrganizationFeaturesConfigurationsResultsSchema = v.array(
  OrganizationFeatureConfigurationResultSchema,
)

export type OrganizationFeaturesConfigurationsResultsSchema = v.InferOutput<
  typeof OrganizationFeaturesConfigurationsResultsSchema
>

export const AutoEnableMembersSchema = v.picklist(['NEW', 'ALL', 'NONE'])

export type AutoEnableMembersSchema = v.InferOutput<typeof AutoEnableMembersSchema>

export const DescribeOrganizationConfigurationResponseSchema = v.object({
  AutoEnable: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether GuardDuty is automatically enabled for accounts added to the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  MemberAccountLimitReached: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'Indicates whether the maximum number of allowed member accounts are already associated with the delegated administrator account for your organization.',
      ),
    ),
  ]),
  DataSources: v.optional(
    v.intersect([
      OrganizationDataSourceConfigurationsResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes which data sources are enabled automatically for member accounts.This parameter is deprecated, use Features instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Features: v.optional(
    v.intersect([
      OrganizationFeaturesConfigurationsResultsSchema,
      v.pipe(
        v.any(),
        v.description('A list of features that are configured for this organization.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  ),
  AutoEnableOrganizationMembers: v.optional(
    v.intersect([
      AutoEnableMembersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization.</p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DescribeOrganizationConfigurationResponseSchema = v.InferOutput<
  typeof DescribeOrganizationConfigurationResponseSchema
>

export const DestinationTypeSchema = v.literal('S3')

export type DestinationTypeSchema = v.InferOutput<typeof DestinationTypeSchema>

export const PublishingStatusSchema = v.picklist([
  'PENDING_VERIFICATION',
  'PUBLISHING',
  'UNABLE_TO_PUBLISH_FIX_DESTINATION_PROPERTY',
  'STOPPED',
])

export type PublishingStatusSchema = v.InferOutput<typeof PublishingStatusSchema>

export const DestinationPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      DestinationArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
          ),
        ),
      ]),
      KmsKeyArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the KMS key to use for encryption.')),
      ]),
    }),
  ),
  v.description(
    'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
  ),
)

export type DestinationPropertiesSchema = v.InferOutput<typeof DestinationPropertiesSchema>

export const DescribePublishingDestinationResponseSchema = v.object({
  DestinationId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The ID of the publishing destination.')),
  ]),
  DestinationType: v.intersect([
    DestinationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of publishing destination. Currently, only Amazon S3 buckets are supported.',
      ),
    ),
  ]),
  Status: v.intersect([
    PublishingStatusSchema,
    v.pipe(v.any(), v.description('The status of the publishing destination.')),
  ]),
  PublishingFailureStartTimestamp: v.intersect([
    LongSchema,
    v.pipe(
      v.any(),
      v.description(
        'The time, in epoch millisecond format, at which GuardDuty was first unable to publish findings to the destination.',
      ),
    ),
  ]),
  DestinationProperties: v.intersect([
    DestinationPropertiesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
      ),
    ),
  ]),
})

export type DescribePublishingDestinationResponseSchema = v.InferOutput<
  typeof DescribePublishingDestinationResponseSchema
>

export const DisableOrganizationAdminAccountResponseSchema = v.partial(v.object({}))

export type DisableOrganizationAdminAccountResponseSchema = v.InferOutput<
  typeof DisableOrganizationAdminAccountResponseSchema
>

export const DisassociateFromAdministratorAccountResponseSchema = v.partial(v.object({}))

export type DisassociateFromAdministratorAccountResponseSchema = v.InferOutput<
  typeof DisassociateFromAdministratorAccountResponseSchema
>

export const DisassociateFromMasterAccountResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'This output is deprecated, use DisassociateFromAdministratorAccountResponse instead',
  ),
  v.metadata({ deprecated: true }),
)

export type DisassociateFromMasterAccountResponseSchema = v.InferOutput<
  typeof DisassociateFromMasterAccountResponseSchema
>

export const DisassociateMembersResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      ),
    ),
  ]),
})

export type DisassociateMembersResponseSchema = v.InferOutput<
  typeof DisassociateMembersResponseSchema
>

export const EnableOrganizationAdminAccountResponseSchema = v.partial(v.object({}))

export type EnableOrganizationAdminAccountResponseSchema = v.InferOutput<
  typeof EnableOrganizationAdminAccountResponseSchema
>

export const AdministratorSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the account used as the administrator account.')),
      ]),
      InvitationId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value that is used to validate the administrator account to the member account.',
          ),
        ),
      ]),
      RelationshipStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the relationship between the administrator and member accounts.',
          ),
        ),
      ]),
      InvitedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The timestamp when the invitation was sent.')),
      ]),
    }),
  ),
  v.description('Contains information about the administrator account and invitation.'),
)

export type AdministratorSchema = v.InferOutput<typeof AdministratorSchema>

export const GetAdministratorAccountResponseSchema = v.object({
  Administrator: v.intersect([
    AdministratorSchema,
    v.pipe(v.any(), v.description('The administrator account details.')),
  ]),
})

export type GetAdministratorAccountResponseSchema = v.InferOutput<
  typeof GetAdministratorAccountResponseSchema
>

export const CountByResourceTypeSchema = v.record(v.string(), LongSchema)

export type CountByResourceTypeSchema = v.InferOutput<typeof CountByResourceTypeSchema>

export const CountByCoverageStatusSchema = v.record(v.string(), LongSchema)

export type CountByCoverageStatusSchema = v.InferOutput<typeof CountByCoverageStatusSchema>

export const CoverageStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      CountByResourceType: v.intersect([
        CountByResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents coverage statistics for EKS clusters aggregated by resource type.',
          ),
        ),
      ]),
      CountByCoverageStatus: v.intersect([
        CountByCoverageStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents coverage statistics for EKS clusters aggregated by coverage status.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the coverage statistics for a resource.'),
)

export type CoverageStatisticsSchema = v.InferOutput<typeof CoverageStatisticsSchema>

export const GetCoverageStatisticsResponseSchema = v.partial(
  v.object({
    CoverageStatistics: v.intersect([
      CoverageStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the count aggregated by the <code>statusCode</code> and <code>resourceType</code>.',
        ),
      ),
    ]),
  }),
)

export type GetCoverageStatisticsResponseSchema = v.InferOutput<
  typeof GetCoverageStatisticsResponseSchema
>

export const CoverageFilterCriterionKeySchema = v.picklist([
  'ACCOUNT_ID',
  'CLUSTER_NAME',
  'RESOURCE_TYPE',
  'COVERAGE_STATUS',
  'ADDON_VERSION',
])

export type CoverageFilterCriterionKeySchema = v.InferOutput<
  typeof CoverageFilterCriterionKeySchema
>

export const CoverageFilterConditionSchema = v.pipe(
  v.partial(
    v.object({
      Equals: v.intersect([
        EqualsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents an equal condition that is applied to a single field while retrieving the coverage details.',
          ),
        ),
      ]),
      NotEquals: v.intersect([
        NotEqualsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a not equal condition that is applied to a single field while retrieving the coverage details.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a condition that when matched will be added to the response of the operation.',
  ),
)

export type CoverageFilterConditionSchema = v.InferOutput<typeof CoverageFilterConditionSchema>

export const CoverageFilterCriterionSchema = v.pipe(
  v.partial(
    v.object({
      CriterionKey: v.intersect([
        CoverageFilterCriterionKeySchema,
        v.pipe(v.any(), v.description('An enum value representing possible filter fields.')),
      ]),
      FilterCondition: v.intersect([
        CoverageFilterConditionSchema,
        v.pipe(v.any(), v.description('Contains information about the condition.')),
      ]),
    }),
  ),
  v.description(
    'Represents a condition that when matched will be added to the response of the operation.',
  ),
)

export type CoverageFilterCriterionSchema = v.InferOutput<typeof CoverageFilterCriterionSchema>

export const CoverageFilterCriterionListSchema = v.pipe(
  v.array(CoverageFilterCriterionSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type CoverageFilterCriterionListSchema = v.InferOutput<
  typeof CoverageFilterCriterionListSchema
>

export const CoverageStatisticsTypeSchema = v.picklist([
  'COUNT_BY_RESOURCE_TYPE',
  'COUNT_BY_COVERAGE_STATUS',
])

export type CoverageStatisticsTypeSchema = v.InferOutput<typeof CoverageStatisticsTypeSchema>

export const FindingPublishingFrequencySchema = v.picklist([
  'FIFTEEN_MINUTES',
  'ONE_HOUR',
  'SIX_HOURS',
])

export type FindingPublishingFrequencySchema = v.InferOutput<
  typeof FindingPublishingFrequencySchema
>

export const DetectorStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type DetectorStatusSchema = v.InferOutput<typeof DetectorStatusSchema>

export const CloudTrailConfigurationResultSchema = v.pipe(
  v.object({
    Status: v.intersect([
      DataSourceStatusSchema,
      v.pipe(
        v.any(),
        v.description('Describes whether CloudTrail is enabled as a data source for the detector.'),
      ),
    ]),
  }),
  v.description(
    'Contains information on the status of CloudTrail as a data source for the detector.',
  ),
)

export type CloudTrailConfigurationResultSchema = v.InferOutput<
  typeof CloudTrailConfigurationResultSchema
>

export const DNSLogsConfigurationResultSchema = v.pipe(
  v.object({
    Status: v.intersect([
      DataSourceStatusSchema,
      v.pipe(v.any(), v.description('Denotes whether DNS logs is enabled as a data source.')),
    ]),
  }),
  v.description('Contains information on the status of DNS logs as a data source.'),
)

export type DNSLogsConfigurationResultSchema = v.InferOutput<
  typeof DNSLogsConfigurationResultSchema
>

export const FlowLogsConfigurationResultSchema = v.pipe(
  v.object({
    Status: v.intersect([
      DataSourceStatusSchema,
      v.pipe(v.any(), v.description('Denotes whether VPC flow logs is enabled as a data source.')),
    ]),
  }),
  v.description('Contains information on the status of VPC flow logs as a data source.'),
)

export type FlowLogsConfigurationResultSchema = v.InferOutput<
  typeof FlowLogsConfigurationResultSchema
>

export const S3LogsConfigurationResultSchema = v.pipe(
  v.object({
    Status: v.intersect([
      DataSourceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that describes whether S3 data event logs are automatically enabled for new members of the organization.',
        ),
      ),
    ]),
  }),
  v.description('Describes whether S3 data event logs will be enabled as a data source.'),
)

export type S3LogsConfigurationResultSchema = v.InferOutput<typeof S3LogsConfigurationResultSchema>

export const KubernetesAuditLogsConfigurationResultSchema = v.pipe(
  v.object({
    Status: v.intersect([
      DataSourceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that describes whether Kubernetes audit logs are enabled as a data source.',
        ),
      ),
    ]),
  }),
  v.description('Describes whether Kubernetes audit logs are enabled as a data source.'),
)

export type KubernetesAuditLogsConfigurationResultSchema = v.InferOutput<
  typeof KubernetesAuditLogsConfigurationResultSchema
>

export const KubernetesConfigurationResultSchema = v.pipe(
  v.object({
    AuditLogs: v.intersect([
      KubernetesAuditLogsConfigurationResultSchema,
      v.pipe(
        v.any(),
        v.description('Describes whether Kubernetes audit logs are enabled as a data source.'),
      ),
    ]),
  }),
  v.description('Describes whether any Kubernetes logs will be enabled as a data source.'),
)

export type KubernetesConfigurationResultSchema = v.InferOutput<
  typeof KubernetesConfigurationResultSchema
>

export const DataSourceConfigurationsResultSchema = v.pipe(
  v.object({
    CloudTrail: v.intersect([
      CloudTrailConfigurationResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains information on the status of CloudTrail as a data source.',
        ),
      ),
    ]),
    DNSLogs: v.intersect([
      DNSLogsConfigurationResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains information on the status of DNS logs as a data source.',
        ),
      ),
    ]),
    FlowLogs: v.intersect([
      FlowLogsConfigurationResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains information on the status of VPC flow logs as a data source.',
        ),
      ),
    ]),
    S3Logs: v.intersect([
      S3LogsConfigurationResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains information on the status of S3 Data event logs as a data source.',
        ),
      ),
    ]),
    Kubernetes: v.optional(
      v.intersect([
        KubernetesConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains information on the status of all Kubernetes data sources.',
          ),
        ),
      ]),
    ),
    MalwareProtection: v.optional(
      v.intersect([
        MalwareProtectionConfigurationResultSchema,
        v.pipe(
          v.any(),
          v.description('Describes the configuration of Malware Protection data sources.'),
        ),
      ]),
    ),
  }),
  v.description('Contains information on the status of data sources for the detector.'),
)

export type DataSourceConfigurationsResultSchema = v.InferOutput<
  typeof DataSourceConfigurationsResultSchema
>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMapSchema = v.InferOutput<typeof TagMapSchema>

export const DetectorFeatureResultSchema = v.picklist([
  'FLOW_LOGS',
  'CLOUD_TRAIL',
  'DNS_LOGS',
  'S3_DATA_EVENTS',
  'EKS_AUDIT_LOGS',
  'EBS_MALWARE_PROTECTION',
  'RDS_LOGIN_EVENTS',
  'EKS_RUNTIME_MONITORING',
  'LAMBDA_NETWORK_LOGS',
])

export type DetectorFeatureResultSchema = v.InferOutput<typeof DetectorFeatureResultSchema>

export const DetectorAdditionalConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        FeatureAdditionalConfigurationSchema,
        v.pipe(v.any(), v.description('Name of the additional configuration.')),
      ]),
      Status: v.intersect([
        FeatureStatusSchema,
        v.pipe(v.any(), v.description('Status of the additional configuration.')),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the additional configuration was last updated. This is in UTC format.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the additional configuration.'),
)

export type DetectorAdditionalConfigurationResultSchema = v.InferOutput<
  typeof DetectorAdditionalConfigurationResultSchema
>

export const DetectorAdditionalConfigurationResultsSchema = v.array(
  DetectorAdditionalConfigurationResultSchema,
)

export type DetectorAdditionalConfigurationResultsSchema = v.InferOutput<
  typeof DetectorAdditionalConfigurationResultsSchema
>

export const DetectorFeatureConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DetectorFeatureResultSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the name of the feature that can be enabled for the detector.'),
        ),
      ]),
      Status: v.intersect([
        FeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the status of the feature that is enabled for the detector.'),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp at which the feature object was updated.')),
      ]),
      AdditionalConfiguration: v.intersect([
        DetectorAdditionalConfigurationResultsSchema,
        v.pipe(v.any(), v.description('Additional configuration for a resource.')),
      ]),
    }),
  ),
  v.description('Contains information about a GuardDuty feature.'),
)

export type DetectorFeatureConfigurationResultSchema = v.InferOutput<
  typeof DetectorFeatureConfigurationResultSchema
>

export const DetectorFeatureConfigurationsResultsSchema = v.array(
  DetectorFeatureConfigurationResultSchema,
)

export type DetectorFeatureConfigurationsResultsSchema = v.InferOutput<
  typeof DetectorFeatureConfigurationsResultsSchema
>

export const GetDetectorResponseSchema = v.object({
  CreatedAt: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The timestamp of when the detector was created.')),
    ]),
  ),
  FindingPublishingFrequency: v.optional(
    v.intersect([
      FindingPublishingFrequencySchema,
      v.pipe(v.any(), v.description('The publishing frequency of the finding.')),
    ]),
  ),
  ServiceRole: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The GuardDuty service role.')),
  ]),
  Status: v.intersect([
    DetectorStatusSchema,
    v.pipe(v.any(), v.description('The detector status.')),
  ]),
  UpdatedAt: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The last-updated timestamp for the detector.')),
    ]),
  ),
  DataSources: v.optional(
    v.intersect([
      DataSourceConfigurationsResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes which data sources are enabled for the detector.This parameter is deprecated, use Features instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags of the detector resource.')),
    ]),
  ),
  Features: v.optional(
    v.intersect([
      DetectorFeatureConfigurationsResultsSchema,
      v.pipe(
        v.any(),
        v.description('Describes the features that have been enabled for the detector.'),
      ),
    ]),
  ),
})

export type GetDetectorResponseSchema = v.InferOutput<typeof GetDetectorResponseSchema>

export const FilterDescriptionSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))

export type FilterDescriptionSchema = v.InferOutput<typeof FilterDescriptionSchema>

export const FilterActionSchema = v.picklist(['NOOP', 'ARCHIVE'])

export type FilterActionSchema = v.InferOutput<typeof FilterActionSchema>

export const FilterRankSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type FilterRankSchema = v.InferOutput<typeof FilterRankSchema>

export const FindingCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      Criterion: v.intersect([
        CriterionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a map of finding properties that match specified conditions and values when querying findings.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the criteria used for querying findings.'),
)

export type FindingCriteriaSchema = v.InferOutput<typeof FindingCriteriaSchema>

export const GetFilterResponseSchema = v.object({
  Name: v.intersect([FilterNameSchema, v.pipe(v.any(), v.description('The name of the filter.'))]),
  Description: v.optional(
    v.intersect([
      FilterDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the filter.')),
    ]),
  ),
  Action: v.intersect([
    FilterActionSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the action that is to be applied to the findings that match the filter.',
      ),
    ),
  ]),
  Rank: v.optional(
    v.intersect([
      FilterRankSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        ),
      ),
    ]),
  ),
  FindingCriteria: v.intersect([
    FindingCriteriaSchema,
    v.pipe(
      v.any(),
      v.description('Represents the criteria to be used in the filter for querying findings.'),
    ),
  ]),
  Tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of the filter resource.'))]),
  ),
})

export type GetFilterResponseSchema = v.InferOutput<typeof GetFilterResponseSchema>

export const DoubleSchema = v.number()

export type DoubleSchema = v.InferOutput<typeof DoubleSchema>

export const AccessKeyDetailsSchema = v.pipe(
  v.partial(
    v.object({
      AccessKeyId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The access key ID of the user.')),
      ]),
      PrincipalId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The principal ID of the user.')),
      ]),
      UserName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the user.')),
      ]),
      UserType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of the user.')),
      ]),
    }),
  ),
  v.description('Contains information about the access keys.'),
)

export type AccessKeyDetailsSchema = v.InferOutput<typeof AccessKeyDetailsSchema>

export const OwnerSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The canonical user ID of the bucket owner. For information about locating your canonical user ID see <a href="https://docs.aws.amazon.com/general/latest/gr/acct-identifiers.html#FindingCanonicalId">Finding Your Account Canonical User ID.</a> ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information on the owner of the bucket.'),
)

export type OwnerSchema = v.InferOutput<typeof OwnerSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('The EC2 instance tag key.'))]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The EC2 instance tag value.')),
      ]),
    }),
  ),
  v.description('Contains information about a tag associated with the EC2 instance.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.array(TagSchema)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const DefaultServerSideEncryptionSchema = v.pipe(
  v.partial(
    v.object({
      EncryptionType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The type of encryption used for objects within the S3 bucket.'),
        ),
      ]),
      KmsMasterKeyArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the KMS encryption key. Only available if the bucket <code>EncryptionType</code> is <code>aws:kms</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information on the server side encryption method used in the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/serv-side-encryption.html">S3 Server-Side Encryption</a> for more information.',
  ),
)

export type DefaultServerSideEncryptionSchema = v.InferOutput<
  typeof DefaultServerSideEncryptionSchema
>

export const AccessControlListSchema = v.pipe(
  v.partial(
    v.object({
      AllowsPublicReadAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether public read access for the bucket is enabled through an Access Control List (ACL).',
          ),
        ),
      ]),
      AllowsPublicWriteAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether public write access for the bucket is enabled through an Access Control List (ACL).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information on the current access control policies for the bucket.'),
)

export type AccessControlListSchema = v.InferOutput<typeof AccessControlListSchema>

export const BucketPolicySchema = v.pipe(
  v.partial(
    v.object({
      AllowsPublicReadAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether public read access for the bucket is enabled through a bucket policy.',
          ),
        ),
      ]),
      AllowsPublicWriteAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates whether public write access for the bucket is enabled through a bucket policy.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information on the current bucket policies for the S3 bucket.'),
)

export type BucketPolicySchema = v.InferOutput<typeof BucketPolicySchema>

export const BlockPublicAccessSchema = v.pipe(
  v.partial(
    v.object({
      IgnorePublicAcls: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if S3 Block Public Access is set to <code>IgnorePublicAcls</code>.',
          ),
        ),
      ]),
      RestrictPublicBuckets: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if S3 Block Public Access is set to <code>RestrictPublicBuckets</code>.',
          ),
        ),
      ]),
      BlockPublicAcls: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if S3 Block Public Access is set to <code>BlockPublicAcls</code>.',
          ),
        ),
      ]),
      BlockPublicPolicy: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates if S3 Block Public Access is set to <code>BlockPublicPolicy</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information on how the bucker owner\'s S3 Block Public Access settings are being applied to the S3 bucket. See <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html">S3 Block Public Access</a> for more information. ',
  ),
)

export type BlockPublicAccessSchema = v.InferOutput<typeof BlockPublicAccessSchema>

export const BucketLevelPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      AccessControlList: v.intersect([
        AccessControlListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information on how Access Control Policies are applied to the bucket.',
          ),
        ),
      ]),
      BucketPolicy: v.intersect([
        BucketPolicySchema,
        v.pipe(
          v.any(),
          v.description('Contains information on the bucket policies for the S3 bucket.'),
        ),
      ]),
      BlockPublicAccess: v.intersect([
        BlockPublicAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information on which account level S3 Block Public Access settings are applied to the S3 bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the bucket level permissions for the S3 bucket.'),
)

export type BucketLevelPermissionsSchema = v.InferOutput<typeof BucketLevelPermissionsSchema>

export const AccountLevelPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      BlockPublicAccess: v.intersect([
        BlockPublicAccessSchema,
        v.pipe(
          v.any(),
          v.description(
            "Describes the S3 Block Public Access settings of the bucket's parent account.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the account level permissions on the S3 bucket.'),
)

export type AccountLevelPermissionsSchema = v.InferOutput<typeof AccountLevelPermissionsSchema>

export const PermissionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      BucketLevelPermissions: v.intersect([
        BucketLevelPermissionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the bucket level permissions for the S3 bucket.',
          ),
        ),
      ]),
      AccountLevelPermissions: v.intersect([
        AccountLevelPermissionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the account level permissions on the S3 bucket.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about how permissions are configured for the S3 bucket.'),
)

export type PermissionConfigurationSchema = v.InferOutput<typeof PermissionConfigurationSchema>

export const PublicAccessSchema = v.pipe(
  v.partial(
    v.object({
      PermissionConfiguration: v.intersect([
        PermissionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about how permissions are configured for the S3 bucket.',
          ),
        ),
      ]),
      EffectivePermission: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the effective permission on this bucket after factoring all attached policies.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the public access policies that apply to the S3 bucket.'),
)

export type PublicAccessSchema = v.InferOutput<typeof PublicAccessSchema>

export const S3BucketDetailSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the S3 bucket.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the S3 bucket.')),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether the bucket is a source or destination bucket.'),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the bucket was created at.')),
      ]),
      Owner: v.intersect([
        OwnerSchema,
        v.pipe(v.any(), v.description('The owner of the S3 bucket.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('All tags attached to the S3 bucket')),
      ]),
      DefaultServerSideEncryption: v.intersect([
        DefaultServerSideEncryptionSchema,
        v.pipe(
          v.any(),
          v.description('Describes the server side encryption method used in the S3 bucket.'),
        ),
      ]),
      PublicAccess: v.intersect([
        PublicAccessSchema,
        v.pipe(
          v.any(),
          v.description('Describes the public access policies that apply to the S3 bucket.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information on the S3 bucket.'),
)

export type S3BucketDetailSchema = v.InferOutput<typeof S3BucketDetailSchema>

export const S3BucketDetailsSchema = v.array(S3BucketDetailSchema)

export type S3BucketDetailsSchema = v.InferOutput<typeof S3BucketDetailsSchema>

export const IamInstanceProfileSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The profile ARN of the EC2 instance.')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The profile ID of the EC2 instance.')),
      ]),
    }),
  ),
  v.description('Contains information about the EC2 instance profile.'),
)

export type IamInstanceProfileSchema = v.InferOutput<typeof IamInstanceProfileSchema>

export const Ipv6AddressesSchema = v.array(StringSchema)

export type Ipv6AddressesSchema = v.InferOutput<typeof Ipv6AddressesSchema>

export const PrivateIpAddressDetailsSchema = v.pipe(
  v.partial(
    v.object({
      PrivateDnsName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The private DNS name of the EC2 instance.')),
      ]),
      PrivateIpAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The private IP address of the EC2 instance.')),
      ]),
    }),
  ),
  v.description('Contains other private IP address information of the EC2 instance.'),
)

export type PrivateIpAddressDetailsSchema = v.InferOutput<typeof PrivateIpAddressDetailsSchema>

export const PrivateIpAddressesSchema = v.array(PrivateIpAddressDetailsSchema)

export type PrivateIpAddressesSchema = v.InferOutput<typeof PrivateIpAddressesSchema>

export const SecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      GroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The security group ID of the EC2 instance.')),
      ]),
      GroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The security group name of the EC2 instance.')),
      ]),
    }),
  ),
  v.description('Contains information about the security groups associated with the EC2 instance.'),
)

export type SecurityGroupSchema = v.InferOutput<typeof SecurityGroupSchema>

export const SecurityGroupsSchema = v.array(SecurityGroupSchema)

export type SecurityGroupsSchema = v.InferOutput<typeof SecurityGroupsSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      Ipv6Addresses: v.intersect([
        Ipv6AddressesSchema,
        v.pipe(v.any(), v.description('A list of IPv6 addresses for the EC2 instance.')),
      ]),
      NetworkInterfaceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the network interface.')),
      ]),
      PrivateDnsName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The private DNS name of the EC2 instance.')),
      ]),
      PrivateIpAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The private IP address of the EC2 instance.')),
      ]),
      PrivateIpAddresses: v.intersect([
        PrivateIpAddressesSchema,
        v.pipe(v.any(), v.description('Other private IP address information of the EC2 instance.')),
      ]),
      PublicDnsName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The public DNS name of the EC2 instance.')),
      ]),
      PublicIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The public IP address of the EC2 instance.')),
      ]),
      SecurityGroups: v.intersect([
        SecurityGroupsSchema,
        v.pipe(v.any(), v.description('The security groups associated with the EC2 instance.')),
      ]),
      SubnetId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The subnet ID of the EC2 instance.')),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The VPC ID of the EC2 instance.')),
      ]),
    }),
  ),
  v.description('Contains information about the elastic network interface of the EC2 instance.'),
)

export type NetworkInterfaceSchema = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = v.array(NetworkInterfaceSchema)

export type NetworkInterfacesSchema = v.InferOutput<typeof NetworkInterfacesSchema>

export const ProductCodeSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The product code information.')),
      ]),
      ProductType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The product code type.')),
      ]),
    }),
  ),
  v.description('Contains information about the product code for the EC2 instance.'),
)

export type ProductCodeSchema = v.InferOutput<typeof ProductCodeSchema>

export const ProductCodesSchema = v.array(ProductCodeSchema)

export type ProductCodesSchema = v.InferOutput<typeof ProductCodesSchema>

export const InstanceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Availability Zone of the EC2 instance.')),
      ]),
      IamInstanceProfile: v.intersect([
        IamInstanceProfileSchema,
        v.pipe(v.any(), v.description('The profile information of the EC2 instance.')),
      ]),
      ImageDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The image description of the EC2 instance.')),
      ]),
      ImageId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The image ID of the EC2 instance.')),
      ]),
      InstanceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the EC2 instance.')),
      ]),
      InstanceState: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The state of the EC2 instance.')),
      ]),
      InstanceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of the EC2 instance.')),
      ]),
      OutpostArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Web Services Outpost. Only applicable to Amazon Web Services Outposts instances.',
          ),
        ),
      ]),
      LaunchTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The launch time of the EC2 instance.')),
      ]),
      NetworkInterfaces: v.intersect([
        NetworkInterfacesSchema,
        v.pipe(
          v.any(),
          v.description('The elastic network interface information of the EC2 instance.'),
        ),
      ]),
      Platform: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The platform of the EC2 instance.')),
      ]),
      ProductCodes: v.intersect([
        ProductCodesSchema,
        v.pipe(v.any(), v.description('The product code of the EC2 instance.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags of the EC2 instance.')),
      ]),
    }),
  ),
  v.description('Contains information about the details of an instance.'),
)

export type InstanceDetailsSchema = v.InferOutput<typeof InstanceDetailsSchema>

export const EksClusterDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('EKS cluster name.'))]),
      Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('EKS cluster ARN.'))]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The VPC ID to which the EKS cluster is attached.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The EKS cluster status.')),
      ]),
      Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The EKS cluster tags.'))]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp when the EKS cluster was created.')),
      ]),
    }),
  ),
  v.description('Details about the EKS cluster involved in a Kubernetes finding.'),
)

export type EksClusterDetailsSchema = v.InferOutput<typeof EksClusterDetailsSchema>

export const GroupsSchema = v.array(StringSchema)

export type GroupsSchema = v.InferOutput<typeof GroupsSchema>

export const KubernetesUserDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The username of the user who called the Kubernetes API.')),
      ]),
      Uid: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user ID of the user who called the Kubernetes API.')),
      ]),
      Groups: v.intersect([
        GroupsSchema,
        v.pipe(
          v.any(),
          v.description('The groups that include the user who called the Kubernetes API.'),
        ),
      ]),
    }),
  ),
  v.description('Details about the Kubernetes user involved in a Kubernetes finding.'),
)

export type KubernetesUserDetailsSchema = v.InferOutput<typeof KubernetesUserDetailsSchema>

export const VolumeMountSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Volume mount name.'))]),
      MountPath: v.intersect([StringSchema, v.pipe(v.any(), v.description('Volume mount path.'))]),
    }),
  ),
  v.description('Container volume mount.'),
)

export type VolumeMountSchema = v.InferOutput<typeof VolumeMountSchema>

export const VolumeMountsSchema = v.array(VolumeMountSchema)

export type VolumeMountsSchema = v.InferOutput<typeof VolumeMountsSchema>

export const SecurityContextSchema = v.pipe(
  v.partial(
    v.object({
      Privileged: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the container is privileged.')),
      ]),
    }),
  ),
  v.description('Container security context.'),
)

export type SecurityContextSchema = v.InferOutput<typeof SecurityContextSchema>

export const ContainerSchema = v.pipe(
  v.partial(
    v.object({
      ContainerRuntime: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The container runtime (such as, Docker or containerd) used to run the container.',
          ),
        ),
      ]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('Container ID.'))]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Container name.'))]),
      Image: v.intersect([StringSchema, v.pipe(v.any(), v.description('Container image.'))]),
      ImagePrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Part of the image name before the last slash. For example, imagePrefix for public.ecr.aws/amazonlinux/amazonlinux:latest would be public.ecr.aws/amazonlinux. If the image name is relative and does not have a slash, this field is empty.',
          ),
        ),
      ]),
      VolumeMounts: v.intersect([
        VolumeMountsSchema,
        v.pipe(v.any(), v.description('Container volume mounts.')),
      ]),
      SecurityContext: v.intersect([
        SecurityContextSchema,
        v.pipe(v.any(), v.description('Container security context.')),
      ]),
    }),
  ),
  v.description('Details of a container.'),
)

export type ContainerSchema = v.InferOutput<typeof ContainerSchema>

export const ContainersSchema = v.array(ContainerSchema)

export type ContainersSchema = v.InferOutput<typeof ContainersSchema>

export const HostPathSchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Path of the file or directory on the host that the volume maps to.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a pre-existing file or directory on the host machine that the volume maps to.',
  ),
)

export type HostPathSchema = v.InferOutput<typeof HostPathSchema>

export const VolumeSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Volume name.'))]),
      HostPath: v.intersect([
        HostPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a pre-existing file or directory on the host machine that the volume maps to.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Volume used by the Kubernetes workload.'),
)

export type VolumeSchema = v.InferOutput<typeof VolumeSchema>

export const VolumesSchema = v.array(VolumeSchema)

export type VolumesSchema = v.InferOutput<typeof VolumesSchema>

export const KubernetesWorkloadDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Kubernetes workload name.')),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Kubernetes workload type (e.g. Pod, Deployment, etc.).')),
      ]),
      Uid: v.intersect([StringSchema, v.pipe(v.any(), v.description('Kubernetes workload ID.'))]),
      Namespace: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Kubernetes namespace that the workload is part of.')),
      ]),
      HostNetwork: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the hostNetwork flag is enabled for the pods included in the workload.',
          ),
        ),
      ]),
      Containers: v.intersect([
        ContainersSchema,
        v.pipe(v.any(), v.description('Containers running as part of the Kubernetes workload.')),
      ]),
      Volumes: v.intersect([
        VolumesSchema,
        v.pipe(v.any(), v.description('Volumes used by the Kubernetes workload.')),
      ]),
    }),
  ),
  v.description('Details about the Kubernetes workload involved in a Kubernetes finding.'),
)

export type KubernetesWorkloadDetailsSchema = v.InferOutput<typeof KubernetesWorkloadDetailsSchema>

export const KubernetesDetailsSchema = v.pipe(
  v.partial(
    v.object({
      KubernetesUserDetails: v.intersect([
        KubernetesUserDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details about the Kubernetes user involved in a Kubernetes finding.'),
        ),
      ]),
      KubernetesWorkloadDetails: v.intersect([
        KubernetesWorkloadDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details about the Kubernetes workload involved in a Kubernetes finding.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Details about Kubernetes resources such as a Kubernetes user or workload resource involved in a Kubernetes finding.',
  ),
)

export type KubernetesDetailsSchema = v.InferOutput<typeof KubernetesDetailsSchema>

export const EbsVolumeDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ScannedVolumeDetails: v.intersect([
        VolumeDetailsSchema,
        v.pipe(v.any(), v.description('List of EBS volumes that were scanned.')),
      ]),
      SkippedVolumeDetails: v.intersect([
        VolumeDetailsSchema,
        v.pipe(
          v.any(),
          v.description('List of EBS volumes that were skipped from the malware scan.'),
        ),
      ]),
    }),
  ),
  v.description('Contains list of scanned and skipped EBS volumes with details.'),
)

export type EbsVolumeDetailsSchema = v.InferOutput<typeof EbsVolumeDetailsSchema>

export const EcsTaskDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task.')),
      ]),
      DefinitionArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the task definition that creates the task.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version counter for the task.')),
      ]),
      TaskCreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix timestamp for the time when the task was created.'),
        ),
      ]),
      StartedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The Unix timestamp for the time when the task started.')),
      ]),
      StartedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains the tag specified when a task is started.')),
      ]),
      Tags: v.intersect([TagsSchema, v.pipe(v.any(), v.description('The tags of the ECS Task.'))]),
      Volumes: v.intersect([
        VolumesSchema,
        v.pipe(v.any(), v.description('The list of data volume definitions for the task.')),
      ]),
      Containers: v.intersect([
        ContainersSchema,
        v.pipe(v.any(), v.description("The containers that's associated with the task.")),
      ]),
      Group: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The name of the task group that's associated with the task."),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the task in an ECS cluster.'),
)

export type EcsTaskDetailsSchema = v.InferOutput<typeof EcsTaskDetailsSchema>

export const EcsClusterDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the ECS Cluster.')),
      ]),
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) that identifies the cluster.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the ECS cluster.')),
      ]),
      ActiveServicesCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of services that are running on the cluster in an ACTIVE state.',
          ),
        ),
      ]),
      RegisteredContainerInstancesCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of container instances registered into the cluster.'),
        ),
      ]),
      RunningTasksCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of tasks in the cluster that are in the RUNNING state.'),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags of the ECS Cluster.')),
      ]),
      TaskDetails: v.intersect([
        EcsTaskDetailsSchema,
        v.pipe(v.any(), v.description('Contains information about the details of the ECS Task.')),
      ]),
    }),
  ),
  v.description('Contains information about the details of the ECS Cluster.'),
)

export type EcsClusterDetailsSchema = v.InferOutput<typeof EcsClusterDetailsSchema>

export const RdsDbInstanceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      DbInstanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier associated to the database instance that was involved in the finding.',
          ),
        ),
      ]),
      Engine: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The database engine of the database instance involved in the finding.'),
        ),
      ]),
      EngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the database engine that was involved in the finding.'),
        ),
      ]),
      DbClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the database cluster that contains the database instance ID involved in the finding.',
          ),
        ),
      ]),
      DbInstanceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that identifies the database instance involved in the finding.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Instance tag key-value pairs associated with the database instance ID.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the resource type <code>RDSDBInstance</code> involved in a GuardDuty finding.',
  ),
)

export type RdsDbInstanceDetailsSchema = v.InferOutput<typeof RdsDbInstanceDetailsSchema>

export const RdsDbUserDetailsSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user name used in the anomalous login attempt.')),
      ]),
      Application: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The application name used in the anomalous login attempt.')),
      ]),
      Database: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the database instance involved in the anomalous login attempt.',
          ),
        ),
      ]),
      Ssl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The version of the Secure Socket Layer (SSL) used for the network.'),
        ),
      ]),
      AuthMethod: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The authentication method used by the user involved in the finding.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the user and authentication details for a database instance involved in the finding.',
  ),
)

export type RdsDbUserDetailsSchema = v.InferOutput<typeof RdsDbUserDetailsSchema>

export const SubnetIdsSchema = v.array(StringSchema)

export type SubnetIdsSchema = v.InferOutput<typeof SubnetIdsSchema>

export const VpcConfigSchema = v.pipe(
  v.partial(
    v.object({
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifiers of the subnets that are associated with your Lambda function.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the Amazon Virtual Private Cloud.')),
      ]),
      SecurityGroups: v.intersect([
        SecurityGroupsSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the security group attached to the Lambda function.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
  ),
)

export type VpcConfigSchema = v.InferOutput<typeof VpcConfigSchema>

export const LambdaDetailsSchema = v.pipe(
  v.partial(
    v.object({
      FunctionArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the Lambda function.')),
      ]),
      FunctionName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of the Lambda function.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Description of the Lambda function.')),
      ]),
      LastModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp when the Lambda function was last modified. This field is in the UTC date string format <code>(2023-03-22T19:37:20.168Z)</code>.',
          ),
        ),
      ]),
      RevisionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The revision ID of the Lambda function version.')),
      ]),
      FunctionVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the Lambda function.')),
      ]),
      Role: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The execution role of the Lambda function.')),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Virtual Private Cloud configuration details associated with your Lambda function.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags attached to this resource, listed in the format of <code>key</code>:<code>value</code> pair.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the Lambda function involved in the finding.'),
)

export type LambdaDetailsSchema = v.InferOutput<typeof LambdaDetailsSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      AccessKeyDetails: v.intersect([
        AccessKeyDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM access key details (user information) of a user that engaged in the activity that prompted GuardDuty to generate a finding.',
          ),
        ),
      ]),
      S3BucketDetails: v.intersect([
        S3BucketDetailsSchema,
        v.pipe(v.any(), v.description('Contains information on the S3 bucket.')),
      ]),
      InstanceDetails: v.intersect([
        InstanceDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The information about the EC2 instance associated with the activity that prompted GuardDuty to generate a finding.',
          ),
        ),
      ]),
      EksClusterDetails: v.intersect([
        EksClusterDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Details about the EKS cluster involved in a Kubernetes finding.'),
        ),
      ]),
      KubernetesDetails: v.intersect([
        KubernetesDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about the Kubernetes user and workload involved in a Kubernetes finding.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type of Amazon Web Services resource.')),
      ]),
      EbsVolumeDetails: v.intersect([
        EbsVolumeDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains list of scanned and skipped EBS volumes with details.'),
        ),
      ]),
      EcsClusterDetails: v.intersect([
        EcsClusterDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Contains information about the details of the ECS Cluster.'),
        ),
      ]),
      ContainerDetails: v.intersect([ContainerSchema, v.any()]),
      RdsDbInstanceDetails: v.intersect([
        RdsDbInstanceDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the database instance to which an anomalous login attempt was made.',
          ),
        ),
      ]),
      RdsDbUserDetails: v.intersect([
        RdsDbUserDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the user details through which anomalous login attempt was made.',
          ),
        ),
      ]),
      LambdaDetails: v.intersect([
        LambdaDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the Lambda function that was involved in a finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the Amazon Web Services resource associated with the activity that prompted GuardDuty to generate a finding.',
  ),
)

export type ResourceSchema = v.InferOutput<typeof ResourceSchema>

export const DomainDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Domain: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The domain information for the Amazon Web Services API call.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the domain.'),
)

export type DomainDetailsSchema = v.InferOutput<typeof DomainDetailsSchema>

export const CitySchema = v.pipe(
  v.partial(
    v.object({
      CityName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The city name of the remote IP address.')),
      ]),
    }),
  ),
  v.description('Contains information about the city associated with the IP address.'),
)

export type CitySchema = v.InferOutput<typeof CitySchema>

export const CountrySchema = v.pipe(
  v.partial(
    v.object({
      CountryCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The country code of the remote IP address.')),
      ]),
      CountryName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The country name of the remote IP address.')),
      ]),
    }),
  ),
  v.description('Contains information about the country where the remote IP address is located.'),
)

export type CountrySchema = v.InferOutput<typeof CountrySchema>

export const GeoLocationSchema = v.pipe(
  v.partial(
    v.object({
      Lat: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The latitude information of the remote IP address.')),
      ]),
      Lon: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The longitude information of the remote IP address.')),
      ]),
    }),
  ),
  v.description('Contains information about the location of the remote IP address.'),
)

export type GeoLocationSchema = v.InferOutput<typeof GeoLocationSchema>

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      Asn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Autonomous System Number (ASN) of the internet provider of the remote IP address.',
          ),
        ),
      ]),
      AsnOrg: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The organization that registered this ASN.')),
      ]),
      Isp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ISP information for the internet provider.')),
      ]),
      Org: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the internet provider.')),
      ]),
    }),
  ),
  v.description('Contains information about the ISP organization of the remote IP address.'),
)

export type OrganizationSchema = v.InferOutput<typeof OrganizationSchema>

export const RemoteIpDetailsSchema = v.pipe(
  v.partial(
    v.object({
      City: v.intersect([
        CitySchema,
        v.pipe(v.any(), v.description('The city information of the remote IP address.')),
      ]),
      Country: v.intersect([
        CountrySchema,
        v.pipe(v.any(), v.description('The country code of the remote IP address.')),
      ]),
      GeoLocation: v.intersect([
        GeoLocationSchema,
        v.pipe(v.any(), v.description('The location information of the remote IP address.')),
      ]),
      IpAddressV4: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IPv4 remote address of the connection.')),
      ]),
      Organization: v.intersect([
        OrganizationSchema,
        v.pipe(
          v.any(),
          v.description('The ISP organization information of the remote IP address.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the remote IP address of the connection.'),
)

export type RemoteIpDetailsSchema = v.InferOutput<typeof RemoteIpDetailsSchema>

export const RemoteAccountDetailsSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID of the remote API caller.'),
        ),
      ]),
      Affiliated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details on whether the Amazon Web Services account of the remote API caller is related to your GuardDuty environment. If this value is <code>True</code> the API caller is affiliated to your account in some way. If it is <code>False</code> the API caller is from outside your environment.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains details about the remote Amazon Web Services account that made the API call.',
  ),
)

export type RemoteAccountDetailsSchema = v.InferOutput<typeof RemoteAccountDetailsSchema>

export const AffectedResourcesSchema = v.record(v.string(), StringSchema)

export type AffectedResourcesSchema = v.InferOutput<typeof AffectedResourcesSchema>

export const AwsApiCallActionSchema = v.pipe(
  v.partial(
    v.object({
      Api: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services API name.')),
      ]),
      CallerType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services API caller type.')),
      ]),
      DomainDetails: v.intersect([
        DomainDetailsSchema,
        v.pipe(
          v.any(),
          v.description('The domain information for the Amazon Web Services API call.'),
        ),
      ]),
      ErrorCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The error code of the failed Amazon Web Services API action.'),
        ),
      ]),
      UserAgent: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The agent through which the API request was made.')),
      ]),
      RemoteIpDetails: v.intersect([
        RemoteIpDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The remote IP information of the connection that initiated the Amazon Web Services API call.',
          ),
        ),
      ]),
      ServiceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services service name whose API was invoked.'),
        ),
      ]),
      RemoteAccountDetails: v.intersect([
        RemoteAccountDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the Amazon Web Services account that made the API call. This field appears if the call was made from outside your account.',
          ),
        ),
      ]),
      AffectedResources: v.intersect([
        AffectedResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The details of the Amazon Web Services account that made the API call. This field identifies the resources that were affected by this API call.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the API action.'),
)

export type AwsApiCallActionSchema = v.InferOutput<typeof AwsApiCallActionSchema>

export const DnsRequestActionSchema = v.pipe(
  v.partial(
    v.object({
      Domain: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The domain information for the API request.')),
      ]),
      Protocol: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The network connection protocol observed in the activity that prompted GuardDuty to generate the finding.',
          ),
        ),
      ]),
      Blocked: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether the targeted port is blocked.')),
      ]),
    }),
  ),
  v.description('Contains information about the DNS_REQUEST action described in this finding.'),
)

export type DnsRequestActionSchema = v.InferOutput<typeof DnsRequestActionSchema>

export const LocalPortDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The port number of the local connection.')),
      ]),
      PortName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The port name of the local connection.')),
      ]),
    }),
  ),
  v.description('Contains information about the port for the local connection.'),
)

export type LocalPortDetailsSchema = v.InferOutput<typeof LocalPortDetailsSchema>

export const LocalIpDetailsSchema = v.pipe(
  v.partial(
    v.object({
      IpAddressV4: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IPv4 local address of the connection.')),
      ]),
    }),
  ),
  v.description('Contains information about the local IP address of the connection.'),
)

export type LocalIpDetailsSchema = v.InferOutput<typeof LocalIpDetailsSchema>

export const RemotePortDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The port number of the remote connection.')),
      ]),
      PortName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The port name of the remote connection.')),
      ]),
    }),
  ),
  v.description('Contains information about the remote port.'),
)

export type RemotePortDetailsSchema = v.InferOutput<typeof RemotePortDetailsSchema>

export const NetworkConnectionActionSchema = v.pipe(
  v.partial(
    v.object({
      Blocked: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether EC2 blocked the network connection to your instance.'),
        ),
      ]),
      ConnectionDirection: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network connection direction.')),
      ]),
      LocalPortDetails: v.intersect([
        LocalPortDetailsSchema,
        v.pipe(v.any(), v.description('The local port information of the connection.')),
      ]),
      Protocol: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network connection protocol.')),
      ]),
      LocalIpDetails: v.intersect([
        LocalIpDetailsSchema,
        v.pipe(v.any(), v.description('The local IP information of the connection.')),
      ]),
      RemoteIpDetails: v.intersect([
        RemoteIpDetailsSchema,
        v.pipe(v.any(), v.description('The remote IP information of the connection.')),
      ]),
      RemotePortDetails: v.intersect([
        RemotePortDetailsSchema,
        v.pipe(v.any(), v.description('The remote port information of the connection.')),
      ]),
    }),
  ),
  v.description(
    'Contains information about the NETWORK_CONNECTION action described in the finding.',
  ),
)

export type NetworkConnectionActionSchema = v.InferOutput<typeof NetworkConnectionActionSchema>

export const PortProbeDetailSchema = v.pipe(
  v.partial(
    v.object({
      LocalPortDetails: v.intersect([
        LocalPortDetailsSchema,
        v.pipe(v.any(), v.description('The local port information of the connection.')),
      ]),
      LocalIpDetails: v.intersect([
        LocalIpDetailsSchema,
        v.pipe(v.any(), v.description('The local IP information of the connection.')),
      ]),
      RemoteIpDetails: v.intersect([
        RemoteIpDetailsSchema,
        v.pipe(v.any(), v.description('The remote IP information of the connection.')),
      ]),
    }),
  ),
  v.description('Contains information about the port probe details.'),
)

export type PortProbeDetailSchema = v.InferOutput<typeof PortProbeDetailSchema>

export const PortProbeDetailsSchema = v.array(PortProbeDetailSchema)

export type PortProbeDetailsSchema = v.InferOutput<typeof PortProbeDetailsSchema>

export const PortProbeActionSchema = v.pipe(
  v.partial(
    v.object({
      Blocked: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether EC2 blocked the port probe to the instance, such as with an ACL.',
          ),
        ),
      ]),
      PortProbeDetails: v.intersect([
        PortProbeDetailsSchema,
        v.pipe(v.any(), v.description('A list of objects related to port probe details.')),
      ]),
    }),
  ),
  v.description('Contains information about the PORT_PROBE action described in the finding.'),
)

export type PortProbeActionSchema = v.InferOutput<typeof PortProbeActionSchema>

export const SourceIpsSchema = v.array(StringSchema)

export type SourceIpsSchema = v.InferOutput<typeof SourceIpsSchema>

export const KubernetesApiCallActionSchema = v.pipe(
  v.partial(
    v.object({
      RequestUri: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Kubernetes API request URI.')),
      ]),
      Verb: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Kubernetes API request HTTP verb.')),
      ]),
      SourceIps: v.intersect([
        SourceIpsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP of the Kubernetes API caller and the IPs of any proxies or load balancers between the caller and the API endpoint.',
          ),
        ),
      ]),
      UserAgent: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user agent of the caller of the Kubernetes API.')),
      ]),
      RemoteIpDetails: v.intersect([RemoteIpDetailsSchema, v.any()]),
      StatusCode: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The resulting HTTP response code of the Kubernetes API call action.'),
        ),
      ]),
      Parameters: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Parameters related to the Kubernetes API call action.')),
      ]),
    }),
  ),
  v.description('Information about the Kubernetes API call action described in this finding.'),
)

export type KubernetesApiCallActionSchema = v.InferOutput<typeof KubernetesApiCallActionSchema>

export const LoginAttributeSchema = v.pipe(
  v.partial(
    v.object({
      User: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the user name which attempted to log in.')),
      ]),
      Application: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Indicates the application name used to attempt log in.')),
      ]),
      FailedLoginAttempts: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the sum of failed (unsuccessful) login attempts made to establish a connection to the database instance.',
          ),
        ),
      ]),
      SuccessfulLoginAttempts: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the sum of successful connections (a correct combination of login attributes) made to the database instance by the actor.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the login attempts.'),
)

export type LoginAttributeSchema = v.InferOutput<typeof LoginAttributeSchema>

export const LoginAttributesSchema = v.array(LoginAttributeSchema)

export type LoginAttributesSchema = v.InferOutput<typeof LoginAttributesSchema>

export const RdsLoginAttemptActionSchema = v.pipe(
  v.partial(
    v.object({
      RemoteIpDetails: v.intersect([RemoteIpDetailsSchema, v.any()]),
      LoginAttributes: v.intersect([
        LoginAttributesSchema,
        v.pipe(v.any(), v.description('Indicates the login attributes used in the login attempt.')),
      ]),
    }),
  ),
  v.description(
    'Indicates that a login attempt was made to the potentially compromised database from a remote IP address.',
  ),
)

export type RdsLoginAttemptActionSchema = v.InferOutput<typeof RdsLoginAttemptActionSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      ActionType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The GuardDuty finding activity type.')),
      ]),
      AwsApiCallAction: v.intersect([
        AwsApiCallActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the AWS_API_CALL action described in this finding.'),
        ),
      ]),
      DnsRequestAction: v.intersect([
        DnsRequestActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the DNS_REQUEST action described in this finding.'),
        ),
      ]),
      NetworkConnectionAction: v.intersect([
        NetworkConnectionActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the NETWORK_CONNECTION action described in this finding.',
          ),
        ),
      ]),
      PortProbeAction: v.intersect([
        PortProbeActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the PORT_PROBE action described in this finding.'),
        ),
      ]),
      KubernetesApiCallAction: v.intersect([
        KubernetesApiCallActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the Kubernetes API call action described in this finding.',
          ),
        ),
      ]),
      RdsLoginAttemptAction: v.intersect([
        RdsLoginAttemptActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about <code>RDS_LOGIN_ATTEMPT</code> action described in this finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about actions.'),
)

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const ThreatNamesSchema = v.array(StringSchema)

export type ThreatNamesSchema = v.InferOutput<typeof ThreatNamesSchema>

export const ThreatIntelligenceDetailSchema = v.pipe(
  v.partial(
    v.object({
      ThreatListName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the threat intelligence list that triggered the finding.'),
        ),
      ]),
      ThreatNames: v.intersect([
        ThreatNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of names of the threats in the threat intelligence list that triggered the finding.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An instance of a threat intelligence detail that constitutes evidence for the finding.',
  ),
)

export type ThreatIntelligenceDetailSchema = v.InferOutput<typeof ThreatIntelligenceDetailSchema>

export const ThreatIntelligenceDetailsSchema = v.array(ThreatIntelligenceDetailSchema)

export type ThreatIntelligenceDetailsSchema = v.InferOutput<typeof ThreatIntelligenceDetailsSchema>

export const EvidenceSchema = v.pipe(
  v.partial(
    v.object({
      ThreatIntelligenceDetails: v.intersect([
        ThreatIntelligenceDetailsSchema,
        v.pipe(
          v.any(),
          v.description('A list of threat intelligence details related to the evidence.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the reason that the finding was generated.'),
)

export type EvidenceSchema = v.InferOutput<typeof EvidenceSchema>

export const ServiceAdditionalInfoSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('This field specifies the value of the additional information.'),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Describes the type of the additional information.')),
      ]),
    }),
  ),
  v.description('Additional information about the generated finding.'),
)

export type ServiceAdditionalInfoSchema = v.InferOutput<typeof ServiceAdditionalInfoSchema>

export const SourcesSchema = v.array(StringSchema)

export type SourcesSchema = v.InferOutput<typeof SourcesSchema>

export const ScannedItemCountSchema = v.pipe(
  v.partial(
    v.object({
      TotalGb: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Total GB of files scanned for malware.')),
      ]),
      Files: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of files scanned.')),
      ]),
      Volumes: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Total number of scanned volumes.')),
      ]),
    }),
  ),
  v.description('Total number of scanned files.'),
)

export type ScannedItemCountSchema = v.InferOutput<typeof ScannedItemCountSchema>

export const ThreatsDetectedItemCountSchema = v.pipe(
  v.partial(
    v.object({
      Files: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Total number of infected files.')),
      ]),
    }),
  ),
  v.description('Contains total number of infected files.'),
)

export type ThreatsDetectedItemCountSchema = v.InferOutput<typeof ThreatsDetectedItemCountSchema>

export const HighestSeverityThreatDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Severity: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Severity level of the highest severity threat detected.')),
      ]),
      ThreatName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Threat name of the highest severity threat detected as part of the malware scan.',
          ),
        ),
      ]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Total number of infected files with the highest severity threat detected.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains details of the highest severity threat detected during scan and number of infected files.',
  ),
)

export type HighestSeverityThreatDetailsSchema = v.InferOutput<
  typeof HighestSeverityThreatDetailsSchema
>

export const ScanFilePathSchema = v.pipe(
  v.partial(
    v.object({
      FilePath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The file path of the infected file.')),
      ]),
      VolumeArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('EBS volume Arn details of the infected file.')),
      ]),
      Hash: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The hash value of the infected file.')),
      ]),
      FileName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('File name of the infected file.')),
      ]),
    }),
  ),
  v.description('Contains details of infected file including name, file path and hash.'),
)

export type ScanFilePathSchema = v.InferOutput<typeof ScanFilePathSchema>

export const FilePathsSchema = v.array(ScanFilePathSchema)

export type FilePathsSchema = v.InferOutput<typeof FilePathsSchema>

export const ScanThreatNameSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the identified threat.')),
      ]),
      Severity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Severity of threat identified as part of the malware scan.'),
        ),
      ]),
      ItemCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Total number of files infected with given threat.')),
      ]),
      FilePaths: v.intersect([
        FilePathsSchema,
        v.pipe(v.any(), v.description('List of infected files in EBS volume with details.')),
      ]),
    }),
  ),
  v.description(
    'Contains files infected with the given threat providing details of malware name and severity.',
  ),
)

export type ScanThreatNameSchema = v.InferOutput<typeof ScanThreatNameSchema>

export const ScanThreatNamesSchema = v.array(ScanThreatNameSchema)

export type ScanThreatNamesSchema = v.InferOutput<typeof ScanThreatNamesSchema>

export const ThreatDetectedByNameSchema = v.pipe(
  v.partial(
    v.object({
      ItemCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Total number of infected files identified.')),
      ]),
      UniqueThreatNameCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Total number of unique threats by name identified, as part of the malware scan.',
          ),
        ),
      ]),
      Shortened: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Flag to determine if the finding contains every single infected file-path and/or every threat.',
          ),
        ),
      ]),
      ThreatNames: v.intersect([
        ScanThreatNamesSchema,
        v.pipe(
          v.any(),
          v.description('List of identified threats with details, organized by threat name.'),
        ),
      ]),
    }),
  ),
  v.description('Contains details about identified threats organized by threat name.'),
)

export type ThreatDetectedByNameSchema = v.InferOutput<typeof ThreatDetectedByNameSchema>

export const ScanDetectionsSchema = v.pipe(
  v.partial(
    v.object({
      ScannedItemCount: v.intersect([
        ScannedItemCountSchema,
        v.pipe(v.any(), v.description('Total number of scanned files.')),
      ]),
      ThreatsDetectedItemCount: v.intersect([
        ThreatsDetectedItemCountSchema,
        v.pipe(v.any(), v.description('Total number of infected files.')),
      ]),
      HighestSeverityThreatDetails: v.intersect([
        HighestSeverityThreatDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details of the highest severity threat detected during malware scan and number of infected files.',
          ),
        ),
      ]),
      ThreatDetectedByName: v.intersect([
        ThreatDetectedByNameSchema,
        v.pipe(
          v.any(),
          v.description('Contains details about identified threats organized by threat name.'),
        ),
      ]),
    }),
  ),
  v.description('Contains a complete view providing malware scan result details.'),
)

export type ScanDetectionsSchema = v.InferOutput<typeof ScanDetectionsSchema>

export const EbsVolumeScanDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ScanId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique Id of the malware scan that generated the finding.')),
      ]),
      ScanStartedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Returns the start date and time of the malware scan.')),
      ]),
      ScanCompletedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Returns the completion date and time of the malware scan.')),
      ]),
      TriggerFindingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('GuardDuty finding ID that triggered a malware scan.')),
      ]),
      Sources: v.intersect([
        SourcesSchema,
        v.pipe(
          v.any(),
          v.description('Contains list of threat intelligence sources used to detect threats.'),
        ),
      ]),
      ScanDetections: v.intersect([
        ScanDetectionsSchema,
        v.pipe(
          v.any(),
          v.description('Contains a complete view providing malware scan result details.'),
        ),
      ]),
    }),
  ),
  v.description('Contains details from the malware scan that created a finding.'),
)

export type EbsVolumeScanDetailsSchema = v.InferOutput<typeof EbsVolumeScanDetailsSchema>

export const LineageObjectSchema = v.pipe(
  v.partial(
    v.object({
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the process started. This is in UTC format.')),
      ]),
      NamespacePid: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The process ID of the child process.')),
      ]),
      UserId: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The user ID of the user that executed the process.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the process.'))]),
      Pid: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The ID of the process.'))]),
      Uuid: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID assigned to the process by GuardDuty.')),
      ]),
      ExecutablePath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The absolute path of the process executable file.')),
      ]),
      Euid: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The effective user ID that was used to execute the process.'),
        ),
      ]),
      ParentUuid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the runtime process details.'),
)

export type LineageObjectSchema = v.InferOutput<typeof LineageObjectSchema>

export const LineageSchema = v.array(LineageObjectSchema)

export type LineageSchema = v.InferOutput<typeof LineageSchema>

export const ProcessDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the process.'))]),
      ExecutablePath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The absolute path of the process executable file.')),
      ]),
      ExecutableSha256: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The <code>SHA256</code> hash of the process executable.')),
      ]),
      NamespacePid: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The ID of the child process.')),
      ]),
      Pwd: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The present working directory of the process.')),
      ]),
      Pid: v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The ID of the process.'))]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time when the process started. This is in UTC format.')),
      ]),
      Uuid: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID assigned to the process by GuardDuty.')),
      ]),
      ParentUuid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique ID of the parent process. This ID is assigned to the parent process by GuardDuty.',
          ),
        ),
      ]),
      User: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user that executed the process.')),
      ]),
      UserId: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The unique ID of the user that executed the process.')),
      ]),
      Euid: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The effective user ID of the user that executed the process.'),
        ),
      ]),
      Lineage: v.intersect([
        LineageSchema,
        v.pipe(v.any(), v.description("Information about the process's lineage.")),
      ]),
    }),
  ),
  v.description('Information about the observed process.'),
)

export type ProcessDetailsSchema = v.InferOutput<typeof ProcessDetailsSchema>

export const FlagsListSchema = v.array(StringSchema)

export type FlagsListSchema = v.InferOutput<typeof FlagsListSchema>

export const MemoryRegionsListSchema = v.array(StringSchema)

export type MemoryRegionsListSchema = v.InferOutput<typeof MemoryRegionsListSchema>

export const RuntimeContextSchema = v.pipe(
  v.partial(
    v.object({
      ModifyingProcess: v.intersect([
        ProcessDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the process that modified the current process. This is available for multiple finding types.',
          ),
        ),
      ]),
      ModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the process modified the current process. The timestamp is in UTC date string format.',
          ),
        ),
      ]),
      ScriptPath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path to the script that was executed.')),
      ]),
      LibraryPath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path to the new library that was loaded.')),
      ]),
      LdPreloadValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of the LD_PRELOAD environment variable.')),
      ]),
      SocketPath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path to the docket socket that was accessed.')),
      ]),
      RuncBinaryPath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The path to the leveraged <code>runc</code> implementation.'),
        ),
      ]),
      ReleaseAgentPath: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The path in the container that modified the release agent file.'),
        ),
      ]),
      MountSource: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path on the host that is mounted by the container.')),
      ]),
      MountTarget: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The path in the container that is mapped to the host directory.'),
        ),
      ]),
      FileSystemType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Represents the type of mounted fileSystem.')),
      ]),
      Flags: v.intersect([
        FlagsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents options that control the behavior of a runtime operation or action. For example, a filesystem mount operation may contain a read-only flag.',
          ),
        ),
      ]),
      ModuleName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the module loaded into the kernel.')),
      ]),
      ModuleFilePath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path to the module loaded into the kernel.')),
      ]),
      ModuleSha256: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The <code>SHA256</code> hash of the module.')),
      ]),
      ShellHistoryFilePath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The path to the modified shell history file.')),
      ]),
      TargetProcess: v.intersect([
        ProcessDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the process that had its memory overwritten by the current process.',
          ),
        ),
      ]),
      AddressFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the communication protocol associated with the address. For example, the address family <code>AF_INET</code> is used for IP version of 4 protocol.',
          ),
        ),
      ]),
      IanaProtocolNumber: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a particular protocol within the address family. Usually there is a single protocol in address families. For example, the address family <code>AF_INET</code> only has the IP protocol.',
          ),
        ),
      ]),
      MemoryRegions: v.intersect([
        MemoryRegionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the Region of a process's address space such as stack and heap.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Additional information about the suspicious activity.'),
)

export type RuntimeContextSchema = v.InferOutput<typeof RuntimeContextSchema>

export const RuntimeDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Process: v.intersect([
        ProcessDetailsSchema,
        v.pipe(v.any(), v.description('Information about the observed process.')),
      ]),
      Context: v.intersect([
        RuntimeContextSchema,
        v.pipe(v.any(), v.description('Additional information about the suspicious activity.')),
      ]),
    }),
  ),
  v.description(
    'Information about the process and any required context values for a specific finding.',
  ),
)

export type RuntimeDetailsSchema = v.InferOutput<typeof RuntimeDetailsSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(
          v.any(),
          v.description('Information about the activity that is described in a finding.'),
        ),
      ]),
      Evidence: v.intersect([
        EvidenceSchema,
        v.pipe(v.any(), v.description('An evidence object associated with the service.')),
      ]),
      Archived: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether this finding is archived.')),
      ]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The total count of the occurrences of this finding type.')),
      ]),
      DetectorId: v.intersect([
        DetectorIdSchema,
        v.pipe(v.any(), v.description('The detector ID for the GuardDuty service.')),
      ]),
      EventFirstSeen: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The first-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
          ),
        ),
      ]),
      EventLastSeen: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last-seen timestamp of the activity that prompted GuardDuty to generate this finding.',
          ),
        ),
      ]),
      ResourceRole: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The resource role information for this finding.')),
      ]),
      ServiceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Web Services service (GuardDuty) that generated a finding.',
          ),
        ),
      ]),
      UserFeedback: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Feedback that was submitted about the finding.')),
      ]),
      AdditionalInfo: v.intersect([
        ServiceAdditionalInfoSchema,
        v.pipe(
          v.any(),
          v.description('Contains additional information about the generated finding.'),
        ),
      ]),
      FeatureName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the feature that generated a finding.')),
      ]),
      EbsVolumeScanDetails: v.intersect([
        EbsVolumeScanDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Returns details from the malware scan that created a finding.'),
        ),
      ]),
      RuntimeDetails: v.intersect([
        RuntimeDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the process and any required context values for a specific finding',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains additional information about the generated finding.'),
)

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const FindingSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the account in which the finding was generated.')),
    ]),
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the finding.'))]),
    Confidence: v.optional(
      v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The confidence score for the finding.')),
      ]),
    ),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time and date when the finding was created.')),
    ]),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the finding.')),
      ]),
    ),
    Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the finding.'))]),
    Partition: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The partition associated with the finding.')),
      ]),
    ),
    Region: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Region where the finding was generated.')),
    ]),
    Resource: v.intersect([ResourceSchema, v.any()]),
    SchemaVersion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The version of the schema used for the finding.')),
    ]),
    Service: v.optional(v.intersect([ServiceSchema, v.any()])),
    Severity: v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('The severity of the finding.')),
    ]),
    Title: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The title of the finding.'))]),
    ),
    Type: v.intersect([FindingTypeSchema, v.pipe(v.any(), v.description('The type of finding.'))]),
    UpdatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The time and date when the finding was last updated.')),
    ]),
  }),
  v.description(
    'Contains information about the finding, which is generated when abnormal or suspicious activity is detected.',
  ),
)

export type FindingSchema = v.InferOutput<typeof FindingSchema>

export const FindingsSchema = v.pipe(v.array(FindingSchema), v.minLength(0), v.maxLength(50))

export type FindingsSchema = v.InferOutput<typeof FindingsSchema>

export const GetFindingsResponseSchema = v.object({
  Findings: v.intersect([FindingsSchema, v.pipe(v.any(), v.description('A list of findings.'))]),
})

export type GetFindingsResponseSchema = v.InferOutput<typeof GetFindingsResponseSchema>

export const CountBySeveritySchema = v.record(v.string(), IntegerSchema)

export type CountBySeveritySchema = v.InferOutput<typeof CountBySeveritySchema>

export const FindingStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      CountBySeverity: v.intersect([
        CountBySeveritySchema,
        v.pipe(
          v.any(),
          v.description('Represents a map of severity to count statistics for a set of findings.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about finding statistics.'),
)

export type FindingStatisticsSchema = v.InferOutput<typeof FindingStatisticsSchema>

export const GetFindingsStatisticsResponseSchema = v.object({
  FindingStatistics: v.intersect([
    FindingStatisticsSchema,
    v.pipe(v.any(), v.description('The finding statistics object.')),
  ]),
})

export type GetFindingsStatisticsResponseSchema = v.InferOutput<
  typeof GetFindingsStatisticsResponseSchema
>

export const FindingStatisticTypeSchema = v.literal('COUNT_BY_SEVERITY')

export type FindingStatisticTypeSchema = v.InferOutput<typeof FindingStatisticTypeSchema>

export const NameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type NameSchema = v.InferOutput<typeof NameSchema>

export const IpSetFormatSchema = v.picklist([
  'TXT',
  'STIX',
  'OTX_CSV',
  'ALIEN_VAULT',
  'PROOF_POINT',
  'FIRE_EYE',
])

export type IpSetFormatSchema = v.InferOutput<typeof IpSetFormatSchema>

export const LocationSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300))

export type LocationSchema = v.InferOutput<typeof LocationSchema>

export const IpSetStatusSchema = v.picklist([
  'INACTIVE',
  'ACTIVATING',
  'ACTIVE',
  'DEACTIVATING',
  'ERROR',
  'DELETE_PENDING',
  'DELETED',
])

export type IpSetStatusSchema = v.InferOutput<typeof IpSetStatusSchema>

export const GetIPSetResponseSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(v.any(), v.description('The user-friendly name for the IPSet.')),
  ]),
  Format: v.intersect([
    IpSetFormatSchema,
    v.pipe(v.any(), v.description('The format of the file that contains the IPSet.')),
  ]),
  Location: v.intersect([
    LocationSchema,
    v.pipe(v.any(), v.description('The URI of the file that contains the IPSet.')),
  ]),
  Status: v.intersect([
    IpSetStatusSchema,
    v.pipe(v.any(), v.description('The status of IPSet file that was uploaded.')),
  ]),
  Tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of the IPSet resource.'))]),
  ),
})

export type GetIPSetResponseSchema = v.InferOutput<typeof GetIPSetResponseSchema>

export const GetInvitationsCountResponseSchema = v.partial(
  v.object({
    InvitationsCount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The number of received invitations.')),
    ]),
  }),
)

export type GetInvitationsCountResponseSchema = v.InferOutput<
  typeof GetInvitationsCountResponseSchema
>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const ScanConditionPairSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description('Represents <i>key</i> <b/> in the map condition.')),
    ]),
    Value: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents optional <i>value</i> <b/> in the map condition. If not specified, only <i>key</i> <b/> will be matched.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents key, value pair to be matched against given resource property.'),
)

export type ScanConditionPairSchema = v.InferOutput<typeof ScanConditionPairSchema>

export const MapEqualsSchema = v.array(ScanConditionPairSchema)

export type MapEqualsSchema = v.InferOutput<typeof MapEqualsSchema>

export const ScanConditionSchema = v.pipe(
  v.object({
    MapEquals: v.intersect([
      MapEqualsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents an <i>mapEqual</i> <b/> condition to be applied to a single field when triggering for malware scan.',
        ),
      ),
    ]),
  }),
  v.description('Contains information about the condition.'),
)

export type ScanConditionSchema = v.InferOutput<typeof ScanConditionSchema>

export const ScanCriterionSchema = v.pipe(
  v.record(v.string(), ScanConditionSchema),
  v.description(
    'Represents a map of resource properties that match specified conditions and values when triggering malware scans.',
  ),
)

export type ScanCriterionSchema = v.InferOutput<typeof ScanCriterionSchema>

export const ScanResourceCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      Include: v.intersect([
        ScanCriterionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents condition that when matched will allow a malware scan for a certain resource.',
          ),
        ),
      ]),
      Exclude: v.intersect([
        ScanCriterionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents condition that when matched will prevent a malware scan for a certain resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about criteria used to filter resources before triggering malware scan.',
  ),
)

export type ScanResourceCriteriaSchema = v.InferOutput<typeof ScanResourceCriteriaSchema>

export const EbsSnapshotPreservationSchema = v.picklist(['NO_RETENTION', 'RETENTION_WITH_FINDING'])

export type EbsSnapshotPreservationSchema = v.InferOutput<typeof EbsSnapshotPreservationSchema>

export const GetMalwareScanSettingsResponseSchema = v.partial(
  v.object({
    ScanResourceCriteria: v.intersect([
      ScanResourceCriteriaSchema,
      v.pipe(
        v.any(),
        v.description('Represents the criteria to be used in the filter for scanning resources.'),
      ),
    ]),
    EbsSnapshotPreservation: v.intersect([
      EbsSnapshotPreservationSchema,
      v.pipe(
        v.any(),
        v.description('An enum value representing possible snapshot preservation settings.'),
      ),
    ]),
  }),
)

export type GetMalwareScanSettingsResponseSchema = v.InferOutput<
  typeof GetMalwareScanSettingsResponseSchema
>

export const MasterSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the account used as the administrator account.')),
      ]),
      InvitationId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value used to validate the administrator account to the member account.',
          ),
        ),
      ]),
      RelationshipStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the relationship between the administrator and member accounts.',
          ),
        ),
      ]),
      InvitedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The timestamp when the invitation was sent.')),
      ]),
    }),
  ),
  v.description('Contains information about the administrator account and invitation.'),
)

export type MasterSchema = v.InferOutput<typeof MasterSchema>

export const GetMasterAccountResponseSchema = v.pipe(
  v.object({
    Master: v.intersect([
      MasterSchema,
      v.pipe(v.any(), v.description('The administrator account details.')),
    ]),
  }),
  v.description('This output is deprecated, use GetAdministratorAccountResponse instead'),
  v.metadata({ deprecated: true }),
)

export type GetMasterAccountResponseSchema = v.InferOutput<typeof GetMasterAccountResponseSchema>

export const MemberAdditionalConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OrgFeatureAdditionalConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the name of the additional configuration that is set for the member account.',
          ),
        ),
      ]),
      Status: v.intersect([
        FeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the status of the additional configuration that is set for the member account.',
          ),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the additional configuration was set for the member account. This is in UTC format.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the additional configuration for the member account.'),
)

export type MemberAdditionalConfigurationResultSchema = v.InferOutput<
  typeof MemberAdditionalConfigurationResultSchema
>

export const MemberAdditionalConfigurationResultsSchema = v.array(
  MemberAdditionalConfigurationResultSchema,
)

export type MemberAdditionalConfigurationResultsSchema = v.InferOutput<
  typeof MemberAdditionalConfigurationResultsSchema
>

export const MemberFeaturesConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OrgFeatureSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the name of the feature that is enabled for the detector.'),
        ),
      ]),
      Status: v.intersect([
        FeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the status of the feature that is enabled for the detector.'),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The timestamp at which the feature object was updated.')),
      ]),
      AdditionalConfiguration: v.intersect([
        MemberAdditionalConfigurationResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the additional configuration of the feature that is configured for the member account.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the features for the member account.'),
)

export type MemberFeaturesConfigurationResultSchema = v.InferOutput<
  typeof MemberFeaturesConfigurationResultSchema
>

export const MemberFeaturesConfigurationsResultsSchema = v.array(
  MemberFeaturesConfigurationResultSchema,
)

export type MemberFeaturesConfigurationsResultsSchema = v.InferOutput<
  typeof MemberFeaturesConfigurationsResultsSchema
>

export const MemberDataSourceConfigurationSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The account ID for the member account.')),
    ]),
    DataSources: v.optional(
      v.intersect([
        DataSourceConfigurationsResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information on the status of data sources for the account.This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Features: v.optional(
      v.intersect([
        MemberFeaturesConfigurationsResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the status of the features for the member account.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains information on which data sources are enabled for a member account.'),
)

export type MemberDataSourceConfigurationSchema = v.InferOutput<
  typeof MemberDataSourceConfigurationSchema
>

export const MemberDataSourceConfigurationsSchema = v.pipe(
  v.array(MemberDataSourceConfigurationSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type MemberDataSourceConfigurationsSchema = v.InferOutput<
  typeof MemberDataSourceConfigurationsSchema
>

export const GetMemberDetectorsResponseSchema = v.object({
  MemberDataSourceConfigurations: v.intersect([
    MemberDataSourceConfigurationsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An object that describes which data sources are enabled for a member account.',
      ),
    ),
  ]),
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
      ),
    ),
  ]),
})

export type GetMemberDetectorsResponseSchema = v.InferOutput<
  typeof GetMemberDetectorsResponseSchema
>

export const MemberSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(v.any(), v.description('The ID of the member account.')),
    ]),
    DetectorId: v.optional(
      v.intersect([
        DetectorIdSchema,
        v.pipe(v.any(), v.description('The detector ID of the member account.')),
      ]),
    ),
    MasterId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The administrator account ID.')),
    ]),
    Email: v.intersect([
      EmailSchema,
      v.pipe(v.any(), v.description('The email address of the member account.')),
    ]),
    RelationshipStatus: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The status of the relationship between the member and the administrator.'),
      ),
    ]),
    InvitedAt: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The timestamp when the invitation was sent.')),
      ]),
    ),
    UpdatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The last-updated timestamp of the member.')),
    ]),
    AdministratorId: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The administrator account ID.'))]),
    ),
  }),
  v.description('Contains information about the member account. '),
)

export type MemberSchema = v.InferOutput<typeof MemberSchema>

export const MembersSchema = v.pipe(v.array(MemberSchema), v.minLength(0), v.maxLength(50))

export type MembersSchema = v.InferOutput<typeof MembersSchema>

export const GetMembersResponseSchema = v.object({
  Members: v.intersect([MembersSchema, v.pipe(v.any(), v.description('A list of members.'))]),
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      ),
    ),
  ]),
})

export type GetMembersResponseSchema = v.InferOutput<typeof GetMembersResponseSchema>

export const DataSourceFreeTrialSchema = v.pipe(
  v.partial(
    v.object({
      FreeTrialDaysRemaining: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies the number of days left to use each enabled data source.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about which data sources are enabled for the GuardDuty member account.',
  ),
)

export type DataSourceFreeTrialSchema = v.InferOutput<typeof DataSourceFreeTrialSchema>

export const KubernetesDataSourceFreeTrialSchema = v.pipe(
  v.partial(
    v.object({
      AuditLogs: v.intersect([
        DataSourceFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether Kubernetes audit logs are enabled as a data source.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides details about the Kubernetes resources when it is enabled as a data source.',
  ),
)

export type KubernetesDataSourceFreeTrialSchema = v.InferOutput<
  typeof KubernetesDataSourceFreeTrialSchema
>

export const MalwareProtectionDataSourceFreeTrialSchema = v.pipe(
  v.partial(
    v.object({
      ScanEc2InstanceWithFindings: v.intersect([
        DataSourceFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether Malware Protection for EC2 instances with findings is enabled as a data source.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Provides details about Malware Protection when it is enabled as a data source.'),
)

export type MalwareProtectionDataSourceFreeTrialSchema = v.InferOutput<
  typeof MalwareProtectionDataSourceFreeTrialSchema
>

export const DataSourcesFreeTrialSchema = v.pipe(
  v.partial(
    v.object({
      CloudTrail: v.intersect([
        DataSourceFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether any Amazon Web Services CloudTrail management event logs are enabled as data sources.',
          ),
        ),
      ]),
      DnsLogs: v.intersect([
        DataSourceFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether any DNS logs are enabled as data sources.'),
        ),
      ]),
      FlowLogs: v.intersect([
        DataSourceFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether any VPC Flow logs are enabled as data sources.'),
        ),
      ]),
      S3Logs: v.intersect([
        DataSourceFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether any S3 data event logs are enabled as data sources.'),
        ),
      ]),
      Kubernetes: v.intersect([
        KubernetesDataSourceFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether any Kubernetes logs are enabled as data sources.'),
        ),
      ]),
      MalwareProtection: v.intersect([
        MalwareProtectionDataSourceFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether Malware Protection is enabled as a data source.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about which data sources are enabled for the GuardDuty member account.',
  ),
)

export type DataSourcesFreeTrialSchema = v.InferOutput<typeof DataSourcesFreeTrialSchema>

export const FreeTrialFeatureResultSchema = v.picklist([
  'FLOW_LOGS',
  'CLOUD_TRAIL',
  'DNS_LOGS',
  'S3_DATA_EVENTS',
  'EKS_AUDIT_LOGS',
  'EBS_MALWARE_PROTECTION',
  'RDS_LOGIN_EVENTS',
  'EKS_RUNTIME_MONITORING',
  'LAMBDA_NETWORK_LOGS',
])

export type FreeTrialFeatureResultSchema = v.InferOutput<typeof FreeTrialFeatureResultSchema>

export const FreeTrialFeatureConfigurationResultSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        FreeTrialFeatureResultSchema,
        v.pipe(
          v.any(),
          v.description('The name of the feature for which the free trial is configured.'),
        ),
      ]),
      FreeTrialDaysRemaining: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of the remaining free trial days for the feature.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the free trial period for a feature.'),
)

export type FreeTrialFeatureConfigurationResultSchema = v.InferOutput<
  typeof FreeTrialFeatureConfigurationResultSchema
>

export const FreeTrialFeatureConfigurationsResultsSchema = v.array(
  FreeTrialFeatureConfigurationResultSchema,
)

export type FreeTrialFeatureConfigurationsResultsSchema = v.InferOutput<
  typeof FreeTrialFeatureConfigurationsResultsSchema
>

export const AccountFreeTrialInfoSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The account identifier of the GuardDuty member account.')),
      ]),
      DataSources: v.intersect([
        DataSourcesFreeTrialSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the data source enabled for the GuardDuty member account.This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Features: v.intersect([
        FreeTrialFeatureConfigurationsResultsSchema,
        v.pipe(v.any(), v.description('A list of features enabled for the GuardDuty account.')),
      ]),
    }),
  ),
  v.description('Provides details of the GuardDuty member account that uses a free trial service.'),
)

export type AccountFreeTrialInfoSchema = v.InferOutput<typeof AccountFreeTrialInfoSchema>

export const AccountFreeTrialInfosSchema = v.array(AccountFreeTrialInfoSchema)

export type AccountFreeTrialInfosSchema = v.InferOutput<typeof AccountFreeTrialInfosSchema>

export const GetRemainingFreeTrialDaysResponseSchema = v.partial(
  v.object({
    Accounts: v.intersect([
      AccountFreeTrialInfosSchema,
      v.pipe(
        v.any(),
        v.description(
          'The member accounts which were included in a request and were processed successfully.',
        ),
      ),
    ]),
    UnprocessedAccounts: v.intersect([
      UnprocessedAccountsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The member account that was included in a request but for which the request could not be processed.',
        ),
      ),
    ]),
  }),
)

export type GetRemainingFreeTrialDaysResponseSchema = v.InferOutput<
  typeof GetRemainingFreeTrialDaysResponseSchema
>

export const ThreatIntelSetFormatSchema = v.picklist([
  'TXT',
  'STIX',
  'OTX_CSV',
  'ALIEN_VAULT',
  'PROOF_POINT',
  'FIRE_EYE',
])

export type ThreatIntelSetFormatSchema = v.InferOutput<typeof ThreatIntelSetFormatSchema>

export const ThreatIntelSetStatusSchema = v.picklist([
  'INACTIVE',
  'ACTIVATING',
  'ACTIVE',
  'DEACTIVATING',
  'ERROR',
  'DELETE_PENDING',
  'DELETED',
])

export type ThreatIntelSetStatusSchema = v.InferOutput<typeof ThreatIntelSetStatusSchema>

export const GetThreatIntelSetResponseSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
      ),
    ),
  ]),
  Format: v.intersect([
    ThreatIntelSetFormatSchema,
    v.pipe(v.any(), v.description('The format of the threatIntelSet.')),
  ]),
  Location: v.intersect([
    LocationSchema,
    v.pipe(v.any(), v.description('The URI of the file that contains the ThreatIntelSet. ')),
  ]),
  Status: v.intersect([
    ThreatIntelSetStatusSchema,
    v.pipe(v.any(), v.description('The status of threatIntelSet file uploaded.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags of the threat list resource.')),
    ]),
  ),
})

export type GetThreatIntelSetResponseSchema = v.InferOutput<typeof GetThreatIntelSetResponseSchema>

export const TotalSchema = v.pipe(
  v.partial(
    v.object({
      Amount: v.intersect([StringSchema, v.pipe(v.any(), v.description('The total usage.'))]),
      Unit: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The currency unit that the amount is given in.')),
      ]),
    }),
  ),
  v.description('Contains the total usage with the corresponding currency unit for that value.'),
)

export type TotalSchema = v.InferOutput<typeof TotalSchema>

export const UsageAccountResultSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The Account ID that generated usage.')),
      ]),
      Total: v.intersect([
        TotalSchema,
        v.pipe(v.any(), v.description('Represents the total of usage for the Account ID.')),
      ]),
    }),
  ),
  v.description('Contains information on the total of usage based on account IDs.'),
)

export type UsageAccountResultSchema = v.InferOutput<typeof UsageAccountResultSchema>

export const UsageAccountResultListSchema = v.array(UsageAccountResultSchema)

export type UsageAccountResultListSchema = v.InferOutput<typeof UsageAccountResultListSchema>

export const DataSourceSchema = v.picklist([
  'FLOW_LOGS',
  'CLOUD_TRAIL',
  'DNS_LOGS',
  'S3_LOGS',
  'KUBERNETES_AUDIT_LOGS',
  'EC2_MALWARE_SCAN',
])

export type DataSourceSchema = v.InferOutput<typeof DataSourceSchema>

export const UsageDataSourceResultSchema = v.pipe(
  v.partial(
    v.object({
      DataSource: v.intersect([
        DataSourceSchema,
        v.pipe(v.any(), v.description('The data source type that generated usage.')),
      ]),
      Total: v.intersect([
        TotalSchema,
        v.pipe(
          v.any(),
          v.description('Represents the total of usage for the specified data source.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information on the result of usage based on data source type.'),
)

export type UsageDataSourceResultSchema = v.InferOutput<typeof UsageDataSourceResultSchema>

export const UsageDataSourceResultListSchema = v.array(UsageDataSourceResultSchema)

export type UsageDataSourceResultListSchema = v.InferOutput<typeof UsageDataSourceResultListSchema>

export const UsageResourceResultSchema = v.pipe(
  v.partial(
    v.object({
      Resource: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services resource that generated usage.')),
      ]),
      Total: v.intersect([
        TotalSchema,
        v.pipe(
          v.any(),
          v.description('Represents the sum total of usage for the specified resource type.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information on the sum of usage based on an Amazon Web Services resource.',
  ),
)

export type UsageResourceResultSchema = v.InferOutput<typeof UsageResourceResultSchema>

export const UsageResourceResultListSchema = v.array(UsageResourceResultSchema)

export type UsageResourceResultListSchema = v.InferOutput<typeof UsageResourceResultListSchema>

export const UsageFeatureSchema = v.picklist([
  'FLOW_LOGS',
  'CLOUD_TRAIL',
  'DNS_LOGS',
  'S3_DATA_EVENTS',
  'EKS_AUDIT_LOGS',
  'EBS_MALWARE_PROTECTION',
  'RDS_LOGIN_EVENTS',
  'LAMBDA_NETWORK_LOGS',
  'EKS_RUNTIME_MONITORING',
])

export type UsageFeatureSchema = v.InferOutput<typeof UsageFeatureSchema>

export const UsageFeatureResultSchema = v.pipe(
  v.partial(
    v.object({
      Feature: v.intersect([
        UsageFeatureSchema,
        v.pipe(v.any(), v.description('The feature that generated the usage cost.')),
      ]),
      Total: v.intersect([TotalSchema, v.any()]),
    }),
  ),
  v.description('Contains information about the result of the total usage based on the feature.'),
)

export type UsageFeatureResultSchema = v.InferOutput<typeof UsageFeatureResultSchema>

export const UsageFeatureResultListSchema = v.array(UsageFeatureResultSchema)

export type UsageFeatureResultListSchema = v.InferOutput<typeof UsageFeatureResultListSchema>

export const UsageStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      SumByAccount: v.intersect([
        UsageAccountResultListSchema,
        v.pipe(v.any(), v.description('The usage statistic sum organized by account ID.')),
      ]),
      SumByDataSource: v.intersect([
        UsageDataSourceResultListSchema,
        v.pipe(v.any(), v.description('The usage statistic sum organized by on data source.')),
      ]),
      SumByResource: v.intersect([
        UsageResourceResultListSchema,
        v.pipe(v.any(), v.description('The usage statistic sum organized by resource.')),
      ]),
      TopResources: v.intersect([
        UsageResourceResultListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists the top 50 resources that have generated the most GuardDuty usage, in order from most to least expensive.',
          ),
        ),
      ]),
      SumByFeature: v.intersect([
        UsageFeatureResultListSchema,
        v.pipe(v.any(), v.description('The usage statistic sum organized by feature.')),
      ]),
    }),
  ),
  v.description(
    'Contains the result of GuardDuty usage. If a UsageStatisticType is provided the result for other types will be null. ',
  ),
)

export type UsageStatisticsSchema = v.InferOutput<typeof UsageStatisticsSchema>

export const GetUsageStatisticsResponseSchema = v.partial(
  v.object({
    UsageStatistics: v.intersect([
      UsageStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The usage statistics object. If a UsageStatisticType was provided, the objects representing other types will be null.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  }),
)

export type GetUsageStatisticsResponseSchema = v.InferOutput<
  typeof GetUsageStatisticsResponseSchema
>

export const AccountIdsSchema = v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50))

export type AccountIdsSchema = v.InferOutput<typeof AccountIdsSchema>

export const DataSourceListSchema = v.array(DataSourceSchema)

export type DataSourceListSchema = v.InferOutput<typeof DataSourceListSchema>

export const ResourceListSchema = v.array(StringSchema)

export type ResourceListSchema = v.InferOutput<typeof ResourceListSchema>

export const UsageFeatureListSchema = v.array(UsageFeatureSchema)

export type UsageFeatureListSchema = v.InferOutput<typeof UsageFeatureListSchema>

export const InviteMembersResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      ),
    ),
  ]),
})

export type InviteMembersResponseSchema = v.InferOutput<typeof InviteMembersResponseSchema>

export const AddonDetailsSchema = v.pipe(
  v.partial(
    v.object({
      AddonVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Version of the installed EKS add-on.')),
      ]),
      AddonStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Status of the installed EKS add-on.')),
      ]),
    }),
  ),
  v.description('Information about the installed EKS add-on (GuardDuty security agent).'),
)

export type AddonDetailsSchema = v.InferOutput<typeof AddonDetailsSchema>

export const CoverageEksClusterDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ClusterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of the EKS cluster.')),
      ]),
      CoveredNodes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the nodes within the EKS cluster that have a <code>HEALTHY</code> coverage status.',
          ),
        ),
      ]),
      CompatibleNodes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('Represents all the nodes within the EKS cluster in your account.'),
        ),
      ]),
      AddonDetails: v.intersect([
        AddonDetailsSchema,
        v.pipe(v.any(), v.description('Information about the installed EKS add-on.')),
      ]),
    }),
  ),
  v.description('Information about the EKS cluster that has a coverage status.'),
)

export type CoverageEksClusterDetailsSchema = v.InferOutput<typeof CoverageEksClusterDetailsSchema>

export const ResourceTypeSchema = v.literal('EKS')

export type ResourceTypeSchema = v.InferOutput<typeof ResourceTypeSchema>

export const CoverageResourceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      EksClusterDetails: v.intersect([
        CoverageEksClusterDetailsSchema,
        v.pipe(v.any(), v.description('EKS cluster details involved in the coverage statistics.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of Amazon Web Services resource.')),
      ]),
    }),
  ),
  v.description('Information about the resource for each individual EKS cluster.'),
)

export type CoverageResourceDetailsSchema = v.InferOutput<typeof CoverageResourceDetailsSchema>

export const CoverageStatusSchema = v.picklist(['HEALTHY', 'UNHEALTHY'])

export type CoverageStatusSchema = v.InferOutput<typeof CoverageStatusSchema>

export const CoverageResourceSchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of the resource.')),
      ]),
      DetectorId: v.intersect([
        DetectorIdSchema,
        v.pipe(
          v.any(),
          v.description('The unique ID of the GuardDuty detector associated with the resource.'),
        ),
      ]),
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the Amazon Web Services account.')),
      ]),
      ResourceDetails: v.intersect([
        CoverageResourceDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the resource for which the coverage statistics are retrieved.',
          ),
        ),
      ]),
      CoverageStatus: v.intersect([
        CoverageStatusSchema,
        v.pipe(v.any(), v.description('Represents the status of the EKS cluster coverage.')),
      ]),
      Issue: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the reason why a coverage status was <code>UNHEALTHY</code> for the EKS cluster.',
          ),
        ),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp at which the coverage details for the resource were last updated. This is in UTC format.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the resource of the GuardDuty account.'),
)

export type CoverageResourceSchema = v.InferOutput<typeof CoverageResourceSchema>

export const CoverageResourcesSchema = v.array(CoverageResourceSchema)

export type CoverageResourcesSchema = v.InferOutput<typeof CoverageResourcesSchema>

export const ListCoverageResponseSchema = v.object({
  Resources: v.intersect([
    CoverageResourcesSchema,
    v.pipe(
      v.any(),
      v.description('A list of resources and their attributes providing cluster details.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  ),
})

export type ListCoverageResponseSchema = v.InferOutput<typeof ListCoverageResponseSchema>

export const CoverageSortKeySchema = v.picklist([
  'ACCOUNT_ID',
  'CLUSTER_NAME',
  'COVERAGE_STATUS',
  'ISSUE',
  'ADDON_VERSION',
  'UPDATED_AT',
])

export type CoverageSortKeySchema = v.InferOutput<typeof CoverageSortKeySchema>

export const DetectorIdsSchema = v.pipe(v.array(DetectorIdSchema), v.minLength(0), v.maxLength(50))

export type DetectorIdsSchema = v.InferOutput<typeof DetectorIdsSchema>

export const ListDetectorsResponseSchema = v.object({
  DetectorIds: v.intersect([
    DetectorIdsSchema,
    v.pipe(v.any(), v.description('A list of detector IDs.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  ),
})

export type ListDetectorsResponseSchema = v.InferOutput<typeof ListDetectorsResponseSchema>

export const FilterNamesSchema = v.pipe(v.array(FilterNameSchema), v.minLength(0), v.maxLength(50))

export type FilterNamesSchema = v.InferOutput<typeof FilterNamesSchema>

export const ListFiltersResponseSchema = v.object({
  FilterNames: v.intersect([
    FilterNamesSchema,
    v.pipe(v.any(), v.description('A list of filter names.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  ),
})

export type ListFiltersResponseSchema = v.InferOutput<typeof ListFiltersResponseSchema>

export const FindingIdsSchema = v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50))

export type FindingIdsSchema = v.InferOutput<typeof FindingIdsSchema>

export const ListFindingsResponseSchema = v.object({
  FindingIds: v.intersect([
    FindingIdsSchema,
    v.pipe(v.any(), v.description("The IDs of the findings that you're listing.")),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  ),
})

export type ListFindingsResponseSchema = v.InferOutput<typeof ListFindingsResponseSchema>

export const IpSetIdsSchema = v.pipe(v.array(StringSchema), v.minLength(0), v.maxLength(50))

export type IpSetIdsSchema = v.InferOutput<typeof IpSetIdsSchema>

export const ListIPSetsResponseSchema = v.object({
  IpSetIds: v.intersect([
    IpSetIdsSchema,
    v.pipe(v.any(), v.description('The IDs of the IPSet resources.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  ),
})

export type ListIPSetsResponseSchema = v.InferOutput<typeof ListIPSetsResponseSchema>

export const InvitationSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the account that the invitation was sent from.')),
      ]),
      InvitationId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the invitation. This value is used to validate the inviter account to the member account.',
          ),
        ),
      ]),
      RelationshipStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The status of the relationship between the inviter and invitee accounts.'),
        ),
      ]),
      InvitedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The timestamp when the invitation was sent.')),
      ]),
    }),
  ),
  v.description('Contains information about the invitation to become a member account.'),
)

export type InvitationSchema = v.InferOutput<typeof InvitationSchema>

export const InvitationsSchema = v.pipe(v.array(InvitationSchema), v.minLength(0), v.maxLength(50))

export type InvitationsSchema = v.InferOutput<typeof InvitationsSchema>

export const ListInvitationsResponseSchema = v.partial(
  v.object({
    Invitations: v.intersect([
      InvitationsSchema,
      v.pipe(v.any(), v.description('A list of invitation descriptions.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  }),
)

export type ListInvitationsResponseSchema = v.InferOutput<typeof ListInvitationsResponseSchema>

export const ListMembersResponseSchema = v.partial(
  v.object({
    Members: v.intersect([MembersSchema, v.pipe(v.any(), v.description('A list of members.'))]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  }),
)

export type ListMembersResponseSchema = v.InferOutput<typeof ListMembersResponseSchema>

export const AdminStatusSchema = v.picklist(['ENABLED', 'DISABLE_IN_PROGRESS'])

export type AdminStatusSchema = v.InferOutput<typeof AdminStatusSchema>

export const AdminAccountSchema = v.pipe(
  v.partial(
    v.object({
      AdminAccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID for the account.')),
      ]),
      AdminStatus: v.intersect([
        AdminStatusSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the account is enabled as the delegated administrator.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The account within the organization specified as the GuardDuty delegated administrator.',
  ),
)

export type AdminAccountSchema = v.InferOutput<typeof AdminAccountSchema>

export const AdminAccountsSchema = v.pipe(
  v.array(AdminAccountSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type AdminAccountsSchema = v.InferOutput<typeof AdminAccountsSchema>

export const ListOrganizationAdminAccountsResponseSchema = v.partial(
  v.object({
    AdminAccounts: v.intersect([
      AdminAccountsSchema,
      v.pipe(
        v.any(),
        v.description('A list of accounts configured as GuardDuty delegated administrators.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  }),
)

export type ListOrganizationAdminAccountsResponseSchema = v.InferOutput<
  typeof ListOrganizationAdminAccountsResponseSchema
>

export const DestinationSchema = v.pipe(
  v.object({
    DestinationId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique ID of the publishing destination.')),
    ]),
    DestinationType: v.intersect([
      DestinationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of resource used for the publishing destination. Currently, only Amazon S3 buckets are supported.',
        ),
      ),
    ]),
    Status: v.intersect([
      PublishingStatusSchema,
      v.pipe(v.any(), v.description('The status of the publishing destination.')),
    ]),
  }),
  v.description(
    'Contains information about the publishing destination, including the ID, type, and status.',
  ),
)

export type DestinationSchema = v.InferOutput<typeof DestinationSchema>

export const DestinationsSchema = v.array(DestinationSchema)

export type DestinationsSchema = v.InferOutput<typeof DestinationsSchema>

export const ListPublishingDestinationsResponseSchema = v.object({
  Destinations: v.intersect([
    DestinationsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A <code>Destinations</code> object that includes information about each publishing destination returned.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the <code>NextToken</code> value returned from the previous request to continue listing results after the first page.',
        ),
      ),
    ]),
  ),
})

export type ListPublishingDestinationsResponseSchema = v.InferOutput<
  typeof ListPublishingDestinationsResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags associated with the resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const ThreatIntelSetIdsSchema = v.pipe(
  v.array(StringSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type ThreatIntelSetIdsSchema = v.InferOutput<typeof ThreatIntelSetIdsSchema>

export const ListThreatIntelSetsResponseSchema = v.object({
  ThreatIntelSetIds: v.intersect([
    ThreatIntelSetIdsSchema,
    v.pipe(v.any(), v.description('The IDs of the ThreatIntelSet resources.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination parameter to be used on the next list operation to retrieve more items.',
        ),
      ),
    ]),
  ),
})

export type ListThreatIntelSetsResponseSchema = v.InferOutput<
  typeof ListThreatIntelSetsResponseSchema
>

export const StartMonitoringMembersResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects that contain the unprocessed account and a result string that explains why it was unprocessed.',
      ),
    ),
  ]),
})

export type StartMonitoringMembersResponseSchema = v.InferOutput<
  typeof StartMonitoringMembersResponseSchema
>

export const StopMonitoringMembersResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of objects that contain an accountId for each account that could not be processed, and a result string that indicates why the account was not processed. ',
      ),
    ),
  ]),
})

export type StopMonitoringMembersResponseSchema = v.InferOutput<
  typeof StopMonitoringMembersResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UnarchiveFindingsResponseSchema = v.partial(v.object({}))

export type UnarchiveFindingsResponseSchema = v.InferOutput<typeof UnarchiveFindingsResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateDetectorResponseSchema = v.partial(v.object({}))

export type UpdateDetectorResponseSchema = v.InferOutput<typeof UpdateDetectorResponseSchema>

export const UpdateFilterResponseSchema = v.object({
  Name: v.intersect([FilterNameSchema, v.pipe(v.any(), v.description('The name of the filter.'))]),
})

export type UpdateFilterResponseSchema = v.InferOutput<typeof UpdateFilterResponseSchema>

export const UpdateFindingsFeedbackResponseSchema = v.partial(v.object({}))

export type UpdateFindingsFeedbackResponseSchema = v.InferOutput<
  typeof UpdateFindingsFeedbackResponseSchema
>

export const UpdateIPSetResponseSchema = v.partial(v.object({}))

export type UpdateIPSetResponseSchema = v.InferOutput<typeof UpdateIPSetResponseSchema>

export const UpdateMalwareScanSettingsResponseSchema = v.partial(v.object({}))

export type UpdateMalwareScanSettingsResponseSchema = v.InferOutput<
  typeof UpdateMalwareScanSettingsResponseSchema
>

export const UpdateMemberDetectorsResponseSchema = v.object({
  UnprocessedAccounts: v.intersect([
    UnprocessedAccountsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of member account IDs that were unable to be processed along with an explanation for why they were not processed.',
      ),
    ),
  ]),
})

export type UpdateMemberDetectorsResponseSchema = v.InferOutput<
  typeof UpdateMemberDetectorsResponseSchema
>

export const MemberAdditionalConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OrgFeatureAdditionalConfigurationSchema,
        v.pipe(v.any(), v.description('Name of the additional configuration.')),
      ]),
      Status: v.intersect([
        FeatureStatusSchema,
        v.pipe(v.any(), v.description('Status of the additional configuration.')),
      ]),
    }),
  ),
  v.description('Information about the additional configuration for the member account.'),
)

export type MemberAdditionalConfigurationSchema = v.InferOutput<
  typeof MemberAdditionalConfigurationSchema
>

export const MemberAdditionalConfigurationsSchema = v.array(MemberAdditionalConfigurationSchema)

export type MemberAdditionalConfigurationsSchema = v.InferOutput<
  typeof MemberAdditionalConfigurationsSchema
>

export const MemberFeaturesConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OrgFeatureSchema,
        v.pipe(v.any(), v.description('The name of the feature.')),
      ]),
      Status: v.intersect([
        FeatureStatusSchema,
        v.pipe(v.any(), v.description('The status of the feature.')),
      ]),
      AdditionalConfiguration: v.intersect([
        MemberAdditionalConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('Additional configuration of the feature for the member account.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the features for the member account.'),
)

export type MemberFeaturesConfigurationSchema = v.InferOutput<
  typeof MemberFeaturesConfigurationSchema
>

export const UpdateOrganizationConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateOrganizationConfigurationResponseSchema = v.InferOutput<
  typeof UpdateOrganizationConfigurationResponseSchema
>

export const OrganizationS3LogsConfigurationSchema = v.pipe(
  v.object({
    AutoEnable: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that contains information on whether S3 data event logs will be enabled automatically as a data source for the organization.',
        ),
      ),
    ]),
  }),
  v.description(
    'Describes whether S3 data event logs will be automatically enabled for new members of the organization.',
  ),
)

export type OrganizationS3LogsConfigurationSchema = v.InferOutput<
  typeof OrganizationS3LogsConfigurationSchema
>

export const OrganizationKubernetesAuditLogsConfigurationSchema = v.pipe(
  v.object({
    AutoEnable: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that contains information on whether Kubernetes audit logs should be enabled automatically as a data source for the organization.',
        ),
      ),
    ]),
  }),
  v.description('Organization-wide Kubernetes audit logs configuration.'),
)

export type OrganizationKubernetesAuditLogsConfigurationSchema = v.InferOutput<
  typeof OrganizationKubernetesAuditLogsConfigurationSchema
>

export const OrganizationKubernetesConfigurationSchema = v.pipe(
  v.object({
    AuditLogs: v.intersect([
      OrganizationKubernetesAuditLogsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether Kubernetes audit logs data source should be auto-enabled for new members joining the organization.',
        ),
      ),
    ]),
  }),
  v.description('Organization-wide Kubernetes data sources configurations.'),
)

export type OrganizationKubernetesConfigurationSchema = v.InferOutput<
  typeof OrganizationKubernetesConfigurationSchema
>

export const OrganizationEbsVolumesSchema = v.pipe(
  v.partial(
    v.object({
      AutoEnable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Organization-wide EBS volumes scan configuration.'),
)

export type OrganizationEbsVolumesSchema = v.InferOutput<typeof OrganizationEbsVolumesSchema>

export const OrganizationScanEc2InstanceWithFindingsSchema = v.pipe(
  v.partial(
    v.object({
      EbsVolumes: v.intersect([
        OrganizationEbsVolumesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether scanning EBS volumes should be auto-enabled for new members joining the organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Organization-wide EC2 instances with findings scan configuration.'),
)

export type OrganizationScanEc2InstanceWithFindingsSchema = v.InferOutput<
  typeof OrganizationScanEc2InstanceWithFindingsSchema
>

export const OrganizationMalwareProtectionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ScanEc2InstanceWithFindings: v.intersect([
        OrganizationScanEc2InstanceWithFindingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether Malware Protection for EC2 instances with findings should be auto-enabled for new members joining the organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Organization-wide Malware Protection configurations.'),
)

export type OrganizationMalwareProtectionConfigurationSchema = v.InferOutput<
  typeof OrganizationMalwareProtectionConfigurationSchema
>

export const OrganizationAdditionalConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OrgFeatureAdditionalConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the additional configuration that will be configured for the organization.',
          ),
        ),
      ]),
      AutoEnable: v.intersect([
        OrgFeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the additional configuration that will be configured for the organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of additional configurations which will be configured for the organization.',
  ),
)

export type OrganizationAdditionalConfigurationSchema = v.InferOutput<
  typeof OrganizationAdditionalConfigurationSchema
>

export const OrganizationAdditionalConfigurationsSchema = v.array(
  OrganizationAdditionalConfigurationSchema,
)

export type OrganizationAdditionalConfigurationsSchema = v.InferOutput<
  typeof OrganizationAdditionalConfigurationsSchema
>

export const OrganizationFeatureConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        OrgFeatureSchema,
        v.pipe(
          v.any(),
          v.description('The name of the feature that will be configured for the organization.'),
        ),
      ]),
      AutoEnable: v.intersect([
        OrgFeatureStatusSchema,
        v.pipe(
          v.any(),
          v.description('The status of the feature that will be configured for the organization.'),
        ),
      ]),
      AdditionalConfiguration: v.intersect([
        OrganizationAdditionalConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('The additional information that will be configured for the organization.'),
        ),
      ]),
    }),
  ),
  v.description('A list of features which will be configured for the organization.'),
)

export type OrganizationFeatureConfigurationSchema = v.InferOutput<
  typeof OrganizationFeatureConfigurationSchema
>

export const UpdatePublishingDestinationResponseSchema = v.partial(v.object({}))

export type UpdatePublishingDestinationResponseSchema = v.InferOutput<
  typeof UpdatePublishingDestinationResponseSchema
>

export const UpdateThreatIntelSetResponseSchema = v.partial(v.object({}))

export type UpdateThreatIntelSetResponseSchema = v.InferOutput<
  typeof UpdateThreatIntelSetResponseSchema
>

export const AcceptAdministratorInvitationRequestSchema = v.object({
  AdministratorId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
      ),
    ),
  ]),
  InvitationId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The value that is used to validate the administrator account to the member account.',
      ),
    ),
  ]),
})

export type AcceptAdministratorInvitationRequestSchema = v.InferOutput<
  typeof AcceptAdministratorInvitationRequestSchema
>

export const AcceptInvitationRequestSchema = v.pipe(
  v.object({
    MasterId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
        ),
      ),
    ]),
    InvitationId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that is used to validate the administrator account to the member account.',
        ),
      ),
    ]),
  }),
  v.description('This input is deprecated, use AcceptAdministratorInvitationRequest instead'),
  v.metadata({ deprecated: true }),
)

export type AcceptInvitationRequestSchema = v.InferOutput<typeof AcceptInvitationRequestSchema>

export const AccountDetailsSchema = v.pipe(
  v.array(AccountDetailSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type AccountDetailsSchema = v.InferOutput<typeof AccountDetailsSchema>

export const ArchiveFindingsRequestSchema = v.object({
  FindingIds: v.intersect([
    FindingIdsSchema,
    v.pipe(v.any(), v.description('The IDs of the findings that you want to archive.')),
  ]),
})

export type ArchiveFindingsRequestSchema = v.InferOutput<typeof ArchiveFindingsRequestSchema>

export const ClientTokenSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))

export type ClientTokenSchema = v.InferOutput<typeof ClientTokenSchema>

export const CoverageFilterCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      FilterCriterion: v.intersect([
        CoverageFilterCriterionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a condition that when matched will be added to the response of the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the criteria used in the filter.'),
)

export type CoverageFilterCriteriaSchema = v.InferOutput<typeof CoverageFilterCriteriaSchema>

export const CoverageSortCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        CoverageSortKeySchema,
        v.pipe(
          v.any(),
          v.description('Represents the field name used to sort the coverage details.'),
        ),
      ]),
      OrderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description('The order in which the sorted findings are to be displayed.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the sorting criteria used in the coverage statistics.'),
)

export type CoverageSortCriteriaSchema = v.InferOutput<typeof CoverageSortCriteriaSchema>

export const CoverageStatisticsTypeListSchema = v.array(CoverageStatisticsTypeSchema)

export type CoverageStatisticsTypeListSchema = v.InferOutput<
  typeof CoverageStatisticsTypeListSchema
>

export const DataSourceConfigurationsSchema = v.pipe(
  v.partial(
    v.object({
      S3Logs: v.intersect([
        S3LogsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether S3 data event logs are enabled as a data source.'),
        ),
      ]),
      Kubernetes: v.intersect([
        KubernetesConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether any Kubernetes logs are enabled as data sources.'),
        ),
      ]),
      MalwareProtection: v.intersect([
        MalwareProtectionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Describes whether Malware Protection is enabled as a data source.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about which data sources are enabled.'),
)

export type DataSourceConfigurationsSchema = v.InferOutput<typeof DataSourceConfigurationsSchema>

export const DetectorFeatureConfigurationsSchema = v.array(DetectorFeatureConfigurationSchema)

export type DetectorFeatureConfigurationsSchema = v.InferOutput<
  typeof DetectorFeatureConfigurationsSchema
>

export const CreateDetectorRequestSchema = v.object({
  Enable: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description('A Boolean value that specifies whether the detector is to be enabled.'),
    ),
  ]),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token for the create request.')),
    ]),
  ),
  FindingPublishingFrequency: v.optional(
    v.intersect([
      FindingPublishingFrequencySchema,
      v.pipe(
        v.any(),
        v.description('A value that specifies how frequently updated findings are exported.'),
      ),
    ]),
  ),
  DataSources: v.optional(
    v.intersect([
      DataSourceConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Describes which data sources will be enabled for the detector.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to be added to a new detector resource.')),
    ]),
  ),
  Features: v.optional(
    v.intersect([
      DetectorFeatureConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('A list of features that will be configured for the detector.'),
      ),
    ]),
  ),
})

export type CreateDetectorRequestSchema = v.InferOutput<typeof CreateDetectorRequestSchema>

export const CreateFilterRequestSchema = v.object({
  Name: v.intersect([
    FilterNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      FilterDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
        ),
      ),
    ]),
  ),
  Action: v.optional(
    v.intersect([
      FilterActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the action that is to be applied to the findings that match the filter.',
        ),
      ),
    ]),
  ),
  Rank: v.optional(
    v.intersect([
      FilterRankSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        ),
      ),
    ]),
  ),
  FindingCriteria: v.intersect([
    FindingCriteriaSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Represents the criteria to be used in the filter for querying findings.</p> <p>You can only use the following attributes to query findings:</p> <ul> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.outpostArn</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.errorCode</p> </li> <li> <p>service.action.awsApiCallAction.userAgent</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.localIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>resource.s3BucketDetails.publicAccess.effectivePermissions</p> </li> <li> <p>resource.s3BucketDetails.name</p> </li> <li> <p>resource.s3BucketDetails.tags.key</p> </li> <li> <p>resource.s3BucketDetails.tags.value</p> </li> <li> <p>resource.s3BucketDetails.type</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: ISO 8601 string format: YYYY-MM-DDTHH:MM:SS.SSSZ or YYYY-MM-DDTHH:MM:SSZ depending on whether the value contains milliseconds.</p> </li> </ul>',
      ),
    ),
  ]),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token for the create request.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to be added to a new filter resource.')),
    ]),
  ),
})

export type CreateFilterRequestSchema = v.InferOutput<typeof CreateFilterRequestSchema>

export const CreateIPSetRequestSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
      ),
    ),
  ]),
  Format: v.intersect([
    IpSetFormatSchema,
    v.pipe(v.any(), v.description('The format of the file that contains the IPSet.')),
  ]),
  Location: v.intersect([
    LocationSchema,
    v.pipe(v.any(), v.description('The URI of the file that contains the IPSet. ')),
  ]),
  Activate: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
      ),
    ),
  ]),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token for the create request.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to be added to a new IP set resource.')),
    ]),
  ),
})

export type CreateIPSetRequestSchema = v.InferOutput<typeof CreateIPSetRequestSchema>

export const CreateMembersRequestSchema = v.object({
  AccountDetails: v.intersect([
    AccountDetailsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
      ),
    ),
  ]),
})

export type CreateMembersRequestSchema = v.InferOutput<typeof CreateMembersRequestSchema>

export const CreatePublishingDestinationRequestSchema = v.object({
  DestinationType: v.intersect([
    DestinationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
      ),
    ),
  ]),
  DestinationProperties: v.intersect([
    DestinationPropertiesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The properties of the publishing destination, including the ARNs for the destination and the KMS key used for encryption.',
      ),
    ),
  ]),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token for the request.')),
    ]),
  ),
})

export type CreatePublishingDestinationRequestSchema = v.InferOutput<
  typeof CreatePublishingDestinationRequestSchema
>

export const FindingTypesSchema = v.pipe(
  v.array(FindingTypeSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type FindingTypesSchema = v.InferOutput<typeof FindingTypesSchema>

export const CreateSampleFindingsRequestSchema = v.partial(
  v.object({
    FindingTypes: v.intersect([
      FindingTypesSchema,
      v.pipe(v.any(), v.description('The types of sample findings to generate.')),
    ]),
  }),
)

export type CreateSampleFindingsRequestSchema = v.InferOutput<
  typeof CreateSampleFindingsRequestSchema
>

export const CreateThreatIntelSetRequestSchema = v.object({
  Name: v.intersect([
    NameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
      ),
    ),
  ]),
  Format: v.intersect([
    ThreatIntelSetFormatSchema,
    v.pipe(v.any(), v.description('The format of the file that contains the ThreatIntelSet.')),
  ]),
  Location: v.intersect([
    LocationSchema,
    v.pipe(v.any(), v.description('The URI of the file that contains the ThreatIntelSet. ')),
  ]),
  Activate: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
      ),
    ),
  ]),
  ClientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token for the create request.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to be added to a new threat list resource.')),
    ]),
  ),
})

export type CreateThreatIntelSetRequestSchema = v.InferOutput<
  typeof CreateThreatIntelSetRequestSchema
>

export const DeclineInvitationsRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
      ),
    ),
  ]),
})

export type DeclineInvitationsRequestSchema = v.InferOutput<typeof DeclineInvitationsRequestSchema>

export const DeleteDetectorRequestSchema = v.partial(v.object({}))

export type DeleteDetectorRequestSchema = v.InferOutput<typeof DeleteDetectorRequestSchema>

export const DeleteFilterRequestSchema = v.partial(v.object({}))

export type DeleteFilterRequestSchema = v.InferOutput<typeof DeleteFilterRequestSchema>

export const DeleteIPSetRequestSchema = v.partial(v.object({}))

export type DeleteIPSetRequestSchema = v.InferOutput<typeof DeleteIPSetRequestSchema>

export const DeleteInvitationsRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
      ),
    ),
  ]),
})

export type DeleteInvitationsRequestSchema = v.InferOutput<typeof DeleteInvitationsRequestSchema>

export const DeleteMembersRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of account IDs of the GuardDuty member accounts that you want to delete.',
      ),
    ),
  ]),
})

export type DeleteMembersRequestSchema = v.InferOutput<typeof DeleteMembersRequestSchema>

export const DeletePublishingDestinationRequestSchema = v.partial(v.object({}))

export type DeletePublishingDestinationRequestSchema = v.InferOutput<
  typeof DeletePublishingDestinationRequestSchema
>

export const DeleteThreatIntelSetRequestSchema = v.partial(v.object({}))

export type DeleteThreatIntelSetRequestSchema = v.InferOutput<
  typeof DeleteThreatIntelSetRequestSchema
>

export const IntegerValueWithMaxSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type IntegerValueWithMaxSchema = v.InferOutput<typeof IntegerValueWithMaxSchema>

export const FilterCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      FilterCriterion: v.intersect([
        FilterCriterionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a condition that when matched will be added to the response of the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the criteria to be used in the filter for describing scan entries.'),
)

export type FilterCriteriaSchema = v.InferOutput<typeof FilterCriteriaSchema>

export const SortCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
          ),
        ),
      ]),
      OrderBy: v.intersect([
        OrderBySchema,
        v.pipe(
          v.any(),
          v.description('The order by which the sorted findings are to be displayed.'),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the criteria used for sorting findings.'),
)

export type SortCriteriaSchema = v.InferOutput<typeof SortCriteriaSchema>

export const DescribeMalwareScansRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      IntegerValueWithMaxSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
        ),
      ),
    ]),
    FilterCriteria: v.intersect([
      FilterCriteriaSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the criteria to be used in the filter for describing scan entries.',
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortCriteriaSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the criteria used for sorting scan entries. The <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_SortCriteria.html#guardduty-Type-SortCriteria-attributeName"> <code>attributeName</code> </a> is required and it must be <code>scanStartTime</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeMalwareScansRequestSchema = v.InferOutput<
  typeof DescribeMalwareScansRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const DescribeOrganizationConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeOrganizationConfigurationRequestSchema = v.InferOutput<
  typeof DescribeOrganizationConfigurationRequestSchema
>

export const DescribePublishingDestinationRequestSchema = v.partial(v.object({}))

export type DescribePublishingDestinationRequestSchema = v.InferOutput<
  typeof DescribePublishingDestinationRequestSchema
>

export const DisableOrganizationAdminAccountRequestSchema = v.object({
  AdminAccountId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
      ),
    ),
  ]),
})

export type DisableOrganizationAdminAccountRequestSchema = v.InferOutput<
  typeof DisableOrganizationAdminAccountRequestSchema
>

export const DisassociateFromAdministratorAccountRequestSchema = v.partial(v.object({}))

export type DisassociateFromAdministratorAccountRequestSchema = v.InferOutput<
  typeof DisassociateFromAdministratorAccountRequestSchema
>

export const DisassociateFromMasterAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'This input is deprecated, use DisassociateFromAdministratorAccountRequest instead',
  ),
  v.metadata({ deprecated: true }),
)

export type DisassociateFromMasterAccountRequestSchema = v.InferOutput<
  typeof DisassociateFromMasterAccountRequestSchema
>

export const DisassociateMembersRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
      ),
    ),
  ]),
})

export type DisassociateMembersRequestSchema = v.InferOutput<
  typeof DisassociateMembersRequestSchema
>

export const EnableOrganizationAdminAccountRequestSchema = v.object({
  AdminAccountId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
      ),
    ),
  ]),
})

export type EnableOrganizationAdminAccountRequestSchema = v.InferOutput<
  typeof EnableOrganizationAdminAccountRequestSchema
>

export const FeedbackSchema = v.picklist(['USEFUL', 'NOT_USEFUL'])

export type FeedbackSchema = v.InferOutput<typeof FeedbackSchema>

export const FindingStatisticTypesSchema = v.pipe(
  v.array(FindingStatisticTypeSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type FindingStatisticTypesSchema = v.InferOutput<typeof FindingStatisticTypesSchema>

export const GetAdministratorAccountRequestSchema = v.partial(v.object({}))

export type GetAdministratorAccountRequestSchema = v.InferOutput<
  typeof GetAdministratorAccountRequestSchema
>

export const GetCoverageStatisticsRequestSchema = v.object({
  FilterCriteria: v.optional(
    v.intersect([
      CoverageFilterCriteriaSchema,
      v.pipe(
        v.any(),
        v.description('Represents the criteria used to filter the coverage statistics'),
      ),
    ]),
  ),
  StatisticsType: v.intersect([
    CoverageStatisticsTypeListSchema,
    v.pipe(
      v.any(),
      v.description('Represents the statistics type used to aggregate the coverage details.'),
    ),
  ]),
})

export type GetCoverageStatisticsRequestSchema = v.InferOutput<
  typeof GetCoverageStatisticsRequestSchema
>

export const GetDetectorRequestSchema = v.partial(v.object({}))

export type GetDetectorRequestSchema = v.InferOutput<typeof GetDetectorRequestSchema>

export const GetFilterRequestSchema = v.partial(v.object({}))

export type GetFilterRequestSchema = v.InferOutput<typeof GetFilterRequestSchema>

export const GetFindingsRequestSchema = v.object({
  FindingIds: v.intersect([
    FindingIdsSchema,
    v.pipe(v.any(), v.description('The IDs of the findings that you want to retrieve.')),
  ]),
  SortCriteria: v.optional(
    v.intersect([
      SortCriteriaSchema,
      v.pipe(v.any(), v.description('Represents the criteria used for sorting findings.')),
    ]),
  ),
})

export type GetFindingsRequestSchema = v.InferOutput<typeof GetFindingsRequestSchema>

export const GetFindingsStatisticsRequestSchema = v.object({
  FindingStatisticTypes: v.intersect([
    FindingStatisticTypesSchema,
    v.pipe(v.any(), v.description('The types of finding statistics to retrieve.')),
  ]),
  FindingCriteria: v.optional(
    v.intersect([
      FindingCriteriaSchema,
      v.pipe(v.any(), v.description('Represents the criteria that is used for querying findings.')),
    ]),
  ),
})

export type GetFindingsStatisticsRequestSchema = v.InferOutput<
  typeof GetFindingsStatisticsRequestSchema
>

export const GetIPSetRequestSchema = v.partial(v.object({}))

export type GetIPSetRequestSchema = v.InferOutput<typeof GetIPSetRequestSchema>

export const GetInvitationsCountRequestSchema = v.partial(v.object({}))

export type GetInvitationsCountRequestSchema = v.InferOutput<
  typeof GetInvitationsCountRequestSchema
>

export const GetMalwareScanSettingsRequestSchema = v.partial(v.object({}))

export type GetMalwareScanSettingsRequestSchema = v.InferOutput<
  typeof GetMalwareScanSettingsRequestSchema
>

export const GetMasterAccountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('This input is deprecated, use GetAdministratorAccountRequest instead'),
  v.metadata({ deprecated: true }),
)

export type GetMasterAccountRequestSchema = v.InferOutput<typeof GetMasterAccountRequestSchema>

export const GetMemberDetectorsRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(v.any(), v.description('The account ID of the member account.')),
  ]),
})

export type GetMemberDetectorsRequestSchema = v.InferOutput<typeof GetMemberDetectorsRequestSchema>

export const GetMembersRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of account IDs of the GuardDuty member accounts that you want to describe.',
      ),
    ),
  ]),
})

export type GetMembersRequestSchema = v.InferOutput<typeof GetMembersRequestSchema>

export const GetRemainingFreeTrialDaysRequestSchema = v.partial(
  v.object({
    AccountIds: v.intersect([
      AccountIdsSchema,
      v.pipe(
        v.any(),
        v.description('A list of account identifiers of the GuardDuty member account.'),
      ),
    ]),
  }),
)

export type GetRemainingFreeTrialDaysRequestSchema = v.InferOutput<
  typeof GetRemainingFreeTrialDaysRequestSchema
>

export const GetThreatIntelSetRequestSchema = v.partial(v.object({}))

export type GetThreatIntelSetRequestSchema = v.InferOutput<typeof GetThreatIntelSetRequestSchema>

export const UsageStatisticTypeSchema = v.picklist([
  'SUM_BY_ACCOUNT',
  'SUM_BY_DATA_SOURCE',
  'SUM_BY_RESOURCE',
  'TOP_RESOURCES',
  'SUM_BY_FEATURES',
])

export type UsageStatisticTypeSchema = v.InferOutput<typeof UsageStatisticTypeSchema>

export const UsageCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      AccountIds: v.intersect([
        AccountIdsSchema,
        v.pipe(v.any(), v.description('The account IDs to aggregate usage statistics from.')),
      ]),
      DataSources: v.intersect([
        DataSourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Resources: v.intersect([
        ResourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resources to aggregate usage statistics from. Only accepts exact resource names.',
          ),
        ),
      ]),
      Features: v.intersect([
        UsageFeatureListSchema,
        v.pipe(v.any(), v.description('The features to aggregate usage statistics from.')),
      ]),
    }),
  ),
  v.description('Contains information about the criteria used to query usage statistics.'),
)

export type UsageCriteriaSchema = v.InferOutput<typeof UsageCriteriaSchema>

export const GetUsageStatisticsRequestSchema = v.object({
  UsageStatisticType: v.intersect([
    UsageStatisticTypeSchema,
    v.pipe(v.any(), v.description('The type of usage statistics to retrieve.')),
  ]),
  UsageCriteria: v.intersect([
    UsageCriteriaSchema,
    v.pipe(v.any(), v.description('Represents the criteria used for querying usage.')),
  ]),
  Unit: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
        ),
      ),
    ]),
  ),
})

export type GetUsageStatisticsRequestSchema = v.InferOutput<typeof GetUsageStatisticsRequestSchema>

export const GuardDutyArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_\/.-]{0,63}:\d+:detector\/[A-Za-z0-9_\/.-]{32,264}$/,
  ),
)

export type GuardDutyArnSchema = v.InferOutput<typeof GuardDutyArnSchema>

export const InviteMembersRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
      ),
    ),
  ]),
  DisableEmailNotification: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
        ),
      ),
    ]),
  ),
  Message: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
        ),
      ),
    ]),
  ),
})

export type InviteMembersRequestSchema = v.InferOutput<typeof InviteMembersRequestSchema>

export const ListCoverageRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
    ]),
    FilterCriteria: v.intersect([
      CoverageFilterCriteriaSchema,
      v.pipe(
        v.any(),
        v.description('Represents the criteria used to filter the coverage details.'),
      ),
    ]),
    SortCriteria: v.intersect([
      CoverageSortCriteriaSchema,
      v.pipe(v.any(), v.description('Represents the criteria used to sort the coverage details.')),
    ]),
  }),
)

export type ListCoverageRequestSchema = v.InferOutput<typeof ListCoverageRequestSchema>

export const ListDetectorsRequestSchema = v.partial(v.object({}))

export type ListDetectorsRequestSchema = v.InferOutput<typeof ListDetectorsRequestSchema>

export const ListFiltersRequestSchema = v.partial(v.object({}))

export type ListFiltersRequestSchema = v.InferOutput<typeof ListFiltersRequestSchema>

export const ListFindingsRequestSchema = v.partial(
  v.object({
    FindingCriteria: v.intersect([
      FindingCriteriaSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Represents the criteria used for querying findings. Valid values include:</p> <ul> <li> <p>JSON field name</p> </li> <li> <p>accountId</p> </li> <li> <p>region</p> </li> <li> <p>confidence</p> </li> <li> <p>id</p> </li> <li> <p>resource.accessKeyDetails.accessKeyId</p> </li> <li> <p>resource.accessKeyDetails.principalId</p> </li> <li> <p>resource.accessKeyDetails.userName</p> </li> <li> <p>resource.accessKeyDetails.userType</p> </li> <li> <p>resource.instanceDetails.iamInstanceProfile.id</p> </li> <li> <p>resource.instanceDetails.imageId</p> </li> <li> <p>resource.instanceDetails.instanceId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.ipv6Addresses</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.privateIpAddresses.privateIpAddress</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicDnsName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.publicIp</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.securityGroups.groupName</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.subnetId</p> </li> <li> <p>resource.instanceDetails.networkInterfaces.vpcId</p> </li> <li> <p>resource.instanceDetails.tags.key</p> </li> <li> <p>resource.instanceDetails.tags.value</p> </li> <li> <p>resource.resourceType</p> </li> <li> <p>service.action.actionType</p> </li> <li> <p>service.action.awsApiCallAction.api</p> </li> <li> <p>service.action.awsApiCallAction.callerType</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.city.cityName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.awsApiCallAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.awsApiCallAction.serviceName</p> </li> <li> <p>service.action.dnsRequestAction.domain</p> </li> <li> <p>service.action.networkConnectionAction.blocked</p> </li> <li> <p>service.action.networkConnectionAction.connectionDirection</p> </li> <li> <p>service.action.networkConnectionAction.localPortDetails.port</p> </li> <li> <p>service.action.networkConnectionAction.protocol</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.country.countryName</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.ipAddressV4</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asn</p> </li> <li> <p>service.action.networkConnectionAction.remoteIpDetails.organization.asnOrg</p> </li> <li> <p>service.action.networkConnectionAction.remotePortDetails.port</p> </li> <li> <p>service.additionalInfo.threatListName</p> </li> <li> <p>service.archived</p> <p>When this attribute is set to 'true', only archived findings are listed. When it's set to 'false', only unarchived findings are listed. When this attribute is not set, all existing findings are listed.</p> </li> <li> <p>service.resourceRole</p> </li> <li> <p>severity</p> </li> <li> <p>type</p> </li> <li> <p>updatedAt</p> <p>Type: Timestamp in Unix Epoch millisecond format: 1486685375000</p> </li> </ul>",
        ),
      ),
    ]),
    SortCriteria: v.intersect([
      SortCriteriaSchema,
      v.pipe(v.any(), v.description('Represents the criteria used for sorting findings.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
        ),
      ),
    ]),
  }),
)

export type ListFindingsRequestSchema = v.InferOutput<typeof ListFindingsRequestSchema>

export const ListIPSetsRequestSchema = v.partial(v.object({}))

export type ListIPSetsRequestSchema = v.InferOutput<typeof ListIPSetsRequestSchema>

export const ListInvitationsRequestSchema = v.partial(v.object({}))

export type ListInvitationsRequestSchema = v.InferOutput<typeof ListInvitationsRequestSchema>

export const ListMembersRequestSchema = v.partial(v.object({}))

export type ListMembersRequestSchema = v.InferOutput<typeof ListMembersRequestSchema>

export const ListOrganizationAdminAccountsRequestSchema = v.partial(v.object({}))

export type ListOrganizationAdminAccountsRequestSchema = v.InferOutput<
  typeof ListOrganizationAdminAccountsRequestSchema
>

export const ListPublishingDestinationsRequestSchema = v.partial(v.object({}))

export type ListPublishingDestinationsRequestSchema = v.InferOutput<
  typeof ListPublishingDestinationsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const ListThreatIntelSetsRequestSchema = v.partial(v.object({}))

export type ListThreatIntelSetsRequestSchema = v.InferOutput<
  typeof ListThreatIntelSetsRequestSchema
>

export const MemberFeaturesConfigurationsSchema = v.array(MemberFeaturesConfigurationSchema)

export type MemberFeaturesConfigurationsSchema = v.InferOutput<
  typeof MemberFeaturesConfigurationsSchema
>

export const OrganizationDataSourceConfigurationsSchema = v.pipe(
  v.partial(
    v.object({
      S3Logs: v.intersect([
        OrganizationS3LogsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether S3 data event logs are enabled for new members of the organization.',
          ),
        ),
      ]),
      Kubernetes: v.intersect([
        OrganizationKubernetesConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the configuration of Kubernetes data sources for new members of the organization.',
          ),
        ),
      ]),
      MalwareProtection: v.intersect([
        OrganizationMalwareProtectionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the configuration of Malware Protection for new members of the organization.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
  ),
)

export type OrganizationDataSourceConfigurationsSchema = v.InferOutput<
  typeof OrganizationDataSourceConfigurationsSchema
>

export const OrganizationFeaturesConfigurationsSchema = v.array(
  OrganizationFeatureConfigurationSchema,
)

export type OrganizationFeaturesConfigurationsSchema = v.InferOutput<
  typeof OrganizationFeaturesConfigurationsSchema
>

export const ScanCriterionKeySchema = v.pipe(
  v.literal('EC2_INSTANCE_TAG'),
  v.description(
    'An enum value representing possible resource properties to match with given scan condition.',
  ),
)

export type ScanCriterionKeySchema = v.InferOutput<typeof ScanCriterionKeySchema>

export const StartMonitoringMembersRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(
      v.any(),
      v.description('A list of account IDs of the GuardDuty member accounts to start monitoring.'),
    ),
  ]),
})

export type StartMonitoringMembersRequestSchema = v.InferOutput<
  typeof StartMonitoringMembersRequestSchema
>

export const StopMonitoringMembersRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(
      v.any(),
      v.description('A list of account IDs for the member accounts to stop monitoring.'),
    ),
  ]),
})

export type StopMonitoringMembersRequestSchema = v.InferOutput<
  typeof StopMonitoringMembersRequestSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('The tags to be added to a resource.')),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UnarchiveFindingsRequestSchema = v.object({
  FindingIds: v.intersect([
    FindingIdsSchema,
    v.pipe(v.any(), v.description('The IDs of the findings to unarchive.')),
  ]),
})

export type UnarchiveFindingsRequestSchema = v.InferOutput<typeof UnarchiveFindingsRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDetectorRequestSchema = v.partial(
  v.object({
    Enable: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Specifies whether the detector is enabled or not enabled.')),
    ]),
    FindingPublishingFrequency: v.intersect([
      FindingPublishingFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
        ),
      ),
    ]),
    DataSources: v.intersect([
      DataSourceConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Describes which data sources will be updated.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>This parameter is deprecated, use Features instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Features: v.intersect([
      DetectorFeatureConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('Provides the features that will be updated for the detector.'),
      ),
    ]),
  }),
)

export type UpdateDetectorRequestSchema = v.InferOutput<typeof UpdateDetectorRequestSchema>

export const UpdateFilterRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      FilterDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
        ),
      ),
    ]),
    Action: v.intersect([
      FilterActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the action that is to be applied to the findings that match the filter.',
        ),
      ),
    ]),
    Rank: v.intersect([
      FilterRankSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
        ),
      ),
    ]),
    FindingCriteria: v.intersect([
      FindingCriteriaSchema,
      v.pipe(
        v.any(),
        v.description('Represents the criteria to be used in the filter for querying findings.'),
      ),
    ]),
  }),
)

export type UpdateFilterRequestSchema = v.InferOutput<typeof UpdateFilterRequestSchema>

export const UpdateFindingsFeedbackRequestSchema = v.object({
  FindingIds: v.intersect([
    FindingIdsSchema,
    v.pipe(
      v.any(),
      v.description('The IDs of the findings that you want to mark as useful or not useful.'),
    ),
  ]),
  Feedback: v.intersect([
    FeedbackSchema,
    v.pipe(v.any(), v.description('The feedback for the finding.')),
  ]),
  Comments: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Additional feedback about the GuardDuty findings.')),
    ]),
  ),
})

export type UpdateFindingsFeedbackRequestSchema = v.InferOutput<
  typeof UpdateFindingsFeedbackRequestSchema
>

export const UpdateIPSetRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The unique ID that specifies the IPSet that you want to update.'),
      ),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(v.any(), v.description('The updated URI of the file that contains the IPSet. ')),
    ]),
    Activate: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated Boolean value that specifies whether the IPSet is active or not.',
        ),
      ),
    ]),
  }),
)

export type UpdateIPSetRequestSchema = v.InferOutput<typeof UpdateIPSetRequestSchema>

export const UpdateMalwareScanSettingsRequestSchema = v.partial(
  v.object({
    ScanResourceCriteria: v.intersect([
      ScanResourceCriteriaSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the criteria to be used in the filter for selecting resources to scan.',
        ),
      ),
    ]),
    EbsSnapshotPreservation: v.intersect([
      EbsSnapshotPreservationSchema,
      v.pipe(
        v.any(),
        v.description('An enum value representing possible snapshot preservation settings.'),
      ),
    ]),
  }),
)

export type UpdateMalwareScanSettingsRequestSchema = v.InferOutput<
  typeof UpdateMalwareScanSettingsRequestSchema
>

export const UpdateMemberDetectorsRequestSchema = v.object({
  AccountIds: v.intersect([
    AccountIdsSchema,
    v.pipe(v.any(), v.description('A list of member account IDs to be updated.')),
  ]),
  DataSources: v.optional(
    v.intersect([
      DataSourceConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  Features: v.optional(
    v.intersect([
      MemberFeaturesConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('A list of features that will be updated for the specified member accounts.'),
      ),
    ]),
  ),
})

export type UpdateMemberDetectorsRequestSchema = v.InferOutput<
  typeof UpdateMemberDetectorsRequestSchema
>

export const UpdateOrganizationConfigurationRequestSchema = v.partial(
  v.object({
    AutoEnable: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>This field is deprecated, use AutoEnableOrganizationMembers instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    DataSources: v.intersect([
      OrganizationDataSourceConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes which data sources will be updated.This parameter is deprecated, use Features instead',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
    Features: v.intersect([
      OrganizationFeaturesConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('A list of features that will be configured for the organization.'),
      ),
    ]),
    AutoEnableOrganizationMembers: v.intersect([
      AutoEnableMembersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type UpdateOrganizationConfigurationRequestSchema = v.InferOutput<
  typeof UpdateOrganizationConfigurationRequestSchema
>

export const UpdatePublishingDestinationRequestSchema = v.partial(
  v.object({
    DestinationProperties: v.intersect([
      DestinationPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>DestinationProperties</code> object that includes the <code>DestinationArn</code> and <code>KmsKeyArn</code> of the publishing destination.',
        ),
      ),
    ]),
  }),
)

export type UpdatePublishingDestinationRequestSchema = v.InferOutput<
  typeof UpdatePublishingDestinationRequestSchema
>

export const UpdateThreatIntelSetRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The unique ID that specifies the ThreatIntelSet that you want to update.'),
      ),
    ]),
    Location: v.intersect([
      LocationSchema,
      v.pipe(
        v.any(),
        v.description('The updated URI of the file that contains the ThreateIntelSet.'),
      ),
    ]),
    Activate: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
        ),
      ),
    ]),
  }),
)

export type UpdateThreatIntelSetRequestSchema = v.InferOutput<
  typeof UpdateThreatIntelSetRequestSchema
>
