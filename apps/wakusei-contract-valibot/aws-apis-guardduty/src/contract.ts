import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AcceptAdministratorInvitationResponseSchema,
  AcceptInvitationResponseSchema,
  AccountDetailSchema,
  AccountIdSchema,
  AccountIdsSchema,
  ArchiveFindingsResponseSchema,
  CoverageFilterCriterionListSchema,
  CoverageSortKeySchema,
  CoverageStatisticsTypeSchema,
  CreateDetectorResponseSchema,
  CreateFilterResponseSchema,
  CreateIPSetResponseSchema,
  CreateMembersResponseSchema,
  CreatePublishingDestinationResponseSchema,
  CreateSampleFindingsResponseSchema,
  CreateThreatIntelSetResponseSchema,
  CriterionSchema,
  DataSourceListSchema,
  DeclineInvitationsResponseSchema,
  DeleteDetectorResponseSchema,
  DeleteFilterResponseSchema,
  DeleteIPSetResponseSchema,
  DeleteInvitationsResponseSchema,
  DeleteMembersResponseSchema,
  DeletePublishingDestinationResponseSchema,
  DeleteThreatIntelSetResponseSchema,
  DescribeMalwareScansResponseSchema,
  DescribeOrganizationConfigurationResponseSchema,
  DescribePublishingDestinationResponseSchema,
  DetectorFeatureConfigurationSchema,
  DisableOrganizationAdminAccountResponseSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  DisassociateMembersResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  FilterCriterionListSchema,
  FindingIdSchema,
  FindingStatisticTypeSchema,
  FindingTypeSchema,
  GetAdministratorAccountResponseSchema,
  GetCoverageStatisticsResponseSchema,
  GetDetectorResponseSchema,
  GetFilterResponseSchema,
  GetFindingsResponseSchema,
  GetFindingsStatisticsResponseSchema,
  GetIPSetResponseSchema,
  GetInvitationsCountResponseSchema,
  GetMalwareScanSettingsResponseSchema,
  GetMasterAccountResponseSchema,
  GetMemberDetectorsResponseSchema,
  GetMembersResponseSchema,
  GetRemainingFreeTrialDaysResponseSchema,
  GetThreatIntelSetResponseSchema,
  GetUsageStatisticsResponseSchema,
  InviteMembersResponseSchema,
  KubernetesConfigurationSchema,
  ListCoverageResponseSchema,
  ListDetectorsResponseSchema,
  ListFiltersResponseSchema,
  ListFindingsResponseSchema,
  ListIPSetsResponseSchema,
  ListInvitationsResponseSchema,
  ListMembersResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  ListPublishingDestinationsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListThreatIntelSetsResponseSchema,
  MalwareProtectionConfigurationSchema,
  MemberFeaturesConfigurationSchema,
  OrderBySchema,
  OrganizationFeatureConfigurationSchema,
  OrganizationKubernetesConfigurationSchema,
  OrganizationMalwareProtectionConfigurationSchema,
  OrganizationS3LogsConfigurationSchema,
  ResourceListSchema,
  S3LogsConfigurationSchema,
  ScanCriterionSchema,
  StartMonitoringMembersResponseSchema,
  StopMonitoringMembersResponseSchema,
  StringSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UnarchiveFindingsResponseSchema,
  UntagResourceResponseSchema,
  UpdateDetectorResponseSchema,
  UpdateFilterResponseSchema,
  UpdateFindingsFeedbackResponseSchema,
  UpdateIPSetResponseSchema,
  UpdateMalwareScanSettingsResponseSchema,
  UpdateMemberDetectorsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
  UpdatePublishingDestinationResponseSchema,
  UpdateThreatIntelSetResponseSchema,
  UsageFeatureListSchema,
} from './components'

export const contract = {
  getDetectorDetectorIdAdministrator: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/administrator',
      description:
        'Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account.',
      successDescription: 'Success',
    })
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(GetAdministratorAccountResponseSchema),
  postDetectorDetectorIdAdministrator: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/administrator',
      description:
        'Accepts the invitation to be a member account and get monitored by a GuardDuty administrator account that sent the invitation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        administratorId: v.pipe(
          v.string(),
          v.description(
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          ),
        ),
        invitationId: v.pipe(
          v.string(),
          v.description(
            'The value that is used to validate the administrator account to the member account.',
          ),
        ),
      }),
    )
    .output(AcceptAdministratorInvitationResponseSchema),
  getDetectorDetectorIdMaster: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/master',
      description:
        'Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(GetMasterAccountResponseSchema),
  postDetectorDetectorIdMaster: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/master',
      description: 'Accepts the invitation to be monitored by a GuardDuty administrator account.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        masterId: v.pipe(
          v.string(),
          v.description(
            "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          ),
        ),
        invitationId: v.pipe(
          v.string(),
          v.description(
            'The value that is used to validate the administrator account to the member account.',
          ),
        ),
      }),
    )
    .output(AcceptInvitationResponseSchema),
  postDetectorDetectorIdFindingsArchive: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/findings/archive',
      description:
        "<p>Archives GuardDuty findings that are specified by the list of finding IDs.</p> <note> <p>Only the administrator account can archive findings. Member accounts don't have permission to archive findings from their accounts.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings that you want to archive.'),
        ),
      }),
    )
    .output(ArchiveFindingsResponseSchema),
  getDetector: oc
    .route({
      method: 'GET',
      path: '/detector',
      description: 'Lists detectorIds of all the existing Amazon GuardDuty detector resources.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDetectorsResponseSchema),
  postDetector: oc
    .route({
      method: 'POST',
      path: '/detector',
      description:
        '<p>Creates a single Amazon GuardDuty detector. A detector is a resource that represents the GuardDuty service. To start using GuardDuty, you must create a detector in each Region where you enable the service. You can have only one detector per account per Region. All data sources are enabled in a new detector by default.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        enable: v.pipe(
          v.boolean(),
          v.description('A Boolean value that specifies whether the detector is to be enabled.'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the create request.'),
          ),
        ),
        findingPublishingFrequency: v.optional(
          v.pipe(
            v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
            v.description('A value that specifies how frequently updated findings are exported.'),
          ),
        ),
        dataSources: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Logs: v.intersect([
                  S3LogsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether S3 data event logs are enabled as a data source.',
                    ),
                  ),
                ]),
                Kubernetes: v.intersect([
                  KubernetesConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                    ),
                  ),
                ]),
                MalwareProtection: v.intersect([
                  MalwareProtectionConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether Malware Protection is enabled as a data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about which data sources are enabled.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be added to a new detector resource.'),
          ),
        ),
        features: v.optional(
          v.pipe(
            v.array(DetectorFeatureConfigurationSchema),
            v.description('A list of features that will be configured for the detector.'),
          ),
        ),
      }),
    )
    .output(CreateDetectorResponseSchema),
  getDetectorDetectorIdFilter: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/filter',
      description: 'Returns a paginated list of the current filters.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListFiltersResponseSchema),
  postDetectorDetectorIdFilter: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/filter',
      description:
        'Creates a filter using the specified finding criteria. The maximum number of saved filters per Amazon Web Services account per Region is 100. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_limits.html">Quotas for GuardDuty</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(64)),
          v.description(
            'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
            v.description(
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
            ),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['NOOP', 'ARCHIVE']),
            v.description(
              'Specifies the action that is to be applied to the findings that match the filter.',
            ),
          ),
        ),
        rank: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
            ),
          ),
        ),
        findingCriteria: v.pipe(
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
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the create request.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be added to a new filter resource.'),
          ),
        ),
      }),
    )
    .output(CreateFilterResponseSchema),
  getDetectorDetectorIdIpset: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/ipset',
      description:
        'Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the IPSets returned are the IPSets from the associated administrator account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListIPSetsResponseSchema),
  postDetectorDetectorIdIpset: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/ipset',
      description:
        "Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet is a list of IP addresses that are trusted for secure communication with Amazon Web Services infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are included in IPSets. Only users from the administrator account can use this operation.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(
            '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
          ),
        ),
        format: v.pipe(
          v.picklist(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE']),
          v.description('The format of the file that contains the IPSet.'),
        ),
        location: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description('The URI of the file that contains the IPSet. '),
        ),
        activate: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the create request.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be added to a new IP set resource.'),
          ),
        ),
      }),
    )
    .output(CreateIPSetResponseSchema),
  getDetectorDetectorIdMember: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/member',
      description:
        'Lists details about all member accounts for the current GuardDuty administrator account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        onlyAssociated: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListMembersResponseSchema),
  postDetectorDetectorIdMember: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member',
      description:
        '<p>Creates member accounts of the current Amazon Web Services account by specifying a list of Amazon Web Services account IDs. This step is a prerequisite for managing the associated member accounts either by invitation or through an organization.</p> <p>When using <code>Create Members</code> as an organizations delegated administrator this action will enable GuardDuty in the added member accounts, with the exception of the organization delegated administrator account, which must enable GuardDuty prior to being added as a member.</p> <p>If you are adding accounts by invitation, use this action after GuardDuty has bee enabled in potential member accounts and before using <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_InviteMembers.html">InviteMembers</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountDetails: v.pipe(
          v.pipe(v.array(AccountDetailSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
          ),
        ),
      }),
    )
    .output(CreateMembersResponseSchema),
  getDetectorDetectorIdPublishingDestination: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/publishingDestination',
      description:
        'Returns a list of publishing destinations associated with the specified <code>detectorId</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListPublishingDestinationsResponseSchema),
  postDetectorDetectorIdPublishingDestination: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/publishingDestination',
      description:
        'Creates a publishing destination to export findings to. The resource to export findings to must exist before you use this operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationType: v.pipe(
          v.literal('S3'),
          v.description(
            'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
          ),
        ),
        destinationProperties: v.pipe(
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
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the request.'),
          ),
        ),
      }),
    )
    .output(CreatePublishingDestinationResponseSchema),
  postDetectorDetectorIdFindingsCreate: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/findings/create',
      description:
        "Generates sample findings of types specified by the list of finding types. If 'NULL' is specified for <code>findingTypes</code>, the API generates sample findings of all supported finding types.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        findingTypes: v.optional(
          v.pipe(
            v.pipe(v.array(FindingTypeSchema), v.minLength(0), v.maxLength(50)),
            v.description('The types of sample findings to generate.'),
          ),
        ),
      }),
    )
    .output(CreateSampleFindingsResponseSchema),
  getDetectorDetectorIdThreatintelset: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/threatintelset',
      description:
        'Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the ThreatIntelSets associated with the administrator account are returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListThreatIntelSetsResponseSchema),
  postDetectorDetectorIdThreatintelset: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/threatintelset',
      description:
        'Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses. GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account can use this operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(
            'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
          ),
        ),
        format: v.pipe(
          v.picklist(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE']),
          v.description('The format of the file that contains the ThreatIntelSet.'),
        ),
        location: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description('The URI of the file that contains the ThreatIntelSet. '),
        ),
        activate: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The idempotency token for the create request.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be added to a new threat list resource.'),
          ),
        ),
      }),
    )
    .output(CreateThreatIntelSetResponseSchema),
  postInvitationDecline: oc
    .route({
      method: 'POST',
      path: '/invitation/decline',
      description:
        'Declines invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
          ),
        ),
      }),
    )
    .output(DeclineInvitationsResponseSchema),
  getDetectorDetectorId: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}',
      description:
        '<p>Retrieves an Amazon GuardDuty detector specified by the detectorId.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(GetDetectorResponseSchema),
  postDetectorDetectorId: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}',
      description:
        '<p>Updates the Amazon GuardDuty detector specified by the detectorId.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        enable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies whether the detector is enabled or not enabled.'),
          ),
        ),
        findingPublishingFrequency: v.optional(
          v.pipe(
            v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
            v.description(
              'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
            ),
          ),
        ),
        dataSources: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Logs: v.intersect([
                  S3LogsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether S3 data event logs are enabled as a data source.',
                    ),
                  ),
                ]),
                Kubernetes: v.intersect([
                  KubernetesConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                    ),
                  ),
                ]),
                MalwareProtection: v.intersect([
                  MalwareProtectionConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether Malware Protection is enabled as a data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about which data sources are enabled.'),
          ),
        ),
        features: v.optional(
          v.pipe(
            v.array(DetectorFeatureConfigurationSchema),
            v.description('Provides the features that will be updated for the detector.'),
          ),
        ),
      }),
    )
    .output(UpdateDetectorResponseSchema),
  deleteDetectorDetectorId: oc
    .route({
      method: 'DELETE',
      path: '/detector/{detectorId}',
      description: 'Deletes an Amazon GuardDuty detector that is specified by the detector ID.',
      successDescription: 'Success',
    })
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(DeleteDetectorResponseSchema),
  getDetectorDetectorIdFilterFilterName: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/filter/{filterName}',
      description: 'Returns the details of the filter specified by the filter name.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterName: v.string(),
      }),
    )
    .output(GetFilterResponseSchema),
  postDetectorDetectorIdFilterFilterName: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/filter/{filterName}',
      description: 'Updates the filter specified by the filter name.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterName: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
            v.description(
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
            ),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['NOOP', 'ARCHIVE']),
            v.description(
              'Specifies the action that is to be applied to the findings that match the filter.',
            ),
          ),
        ),
        rank: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
            ),
          ),
        ),
        findingCriteria: v.optional(
          v.pipe(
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
          ),
        ),
      }),
    )
    .output(UpdateFilterResponseSchema),
  deleteDetectorDetectorIdFilterFilterName: oc
    .route({
      method: 'DELETE',
      path: '/detector/{detectorId}/filter/{filterName}',
      description: 'Deletes the filter specified by the filter name.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterName: v.string(),
      }),
    )
    .output(DeleteFilterResponseSchema),
  getDetectorDetectorIdIpsetIpSetId: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/ipset/{ipSetId}',
      description: 'Retrieves the IPSet specified by the <code>ipSetId</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        ipSetId: v.string(),
      }),
    )
    .output(GetIPSetResponseSchema),
  postDetectorDetectorIdIpsetIpSetId: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/ipset/{ipSetId}',
      description: 'Updates the IPSet specified by the IPSet ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        ipSetId: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description('The unique ID that specifies the IPSet that you want to update.'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description('The updated URI of the file that contains the IPSet. '),
          ),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The updated Boolean value that specifies whether the IPSet is active or not.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateIPSetResponseSchema),
  deleteDetectorDetectorIdIpsetIpSetId: oc
    .route({
      method: 'DELETE',
      path: '/detector/{detectorId}/ipset/{ipSetId}',
      description:
        'Deletes the IPSet specified by the <code>ipSetId</code>. IPSets are called trusted IP lists in the console user interface.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        ipSetId: v.string(),
      }),
    )
    .output(DeleteIPSetResponseSchema),
  postInvitationDelete: oc
    .route({
      method: 'POST',
      path: '/invitation/delete',
      description:
        'Deletes invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
          ),
        ),
      }),
    )
    .output(DeleteInvitationsResponseSchema),
  postDetectorDetectorIdMemberDelete: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member/delete',
      description:
        "<p>Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by the account IDs.</p> <p>With <code>autoEnableOrganizationMembers</code> configuration for your organization set to <code>ALL</code>, you'll receive an error if you attempt to disable GuardDuty for a member account in your organization.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the GuardDuty member accounts that you want to delete.',
          ),
        ),
      }),
    )
    .output(DeleteMembersResponseSchema),
  getDetectorDetectorIdPublishingDestinationDestinationId: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/publishingDestination/{destinationId}',
      description:
        'Returns information about the publishing destination specified by the provided <code>destinationId</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationId: v.string(),
      }),
    )
    .output(DescribePublishingDestinationResponseSchema),
  postDetectorDetectorIdPublishingDestinationDestinationId: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/publishingDestination/{destinationId}',
      description:
        'Updates information about the publishing destination specified by the <code>destinationId</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationId: v.string(),
        destinationProperties: v.optional(
          v.pipe(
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
          ),
        ),
      }),
    )
    .output(UpdatePublishingDestinationResponseSchema),
  deleteDetectorDetectorIdPublishingDestinationDestinationId: oc
    .route({
      method: 'DELETE',
      path: '/detector/{detectorId}/publishingDestination/{destinationId}',
      description:
        'Deletes the publishing definition with the specified <code>destinationId</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationId: v.string(),
      }),
    )
    .output(DeletePublishingDestinationResponseSchema),
  getDetectorDetectorIdThreatintelsetThreatIntelSetId: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/threatintelset/{threatIntelSetId}',
      description: 'Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        threatIntelSetId: v.string(),
      }),
    )
    .output(GetThreatIntelSetResponseSchema),
  postDetectorDetectorIdThreatintelsetThreatIntelSetId: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/threatintelset/{threatIntelSetId}',
      description: 'Updates the ThreatIntelSet specified by the ThreatIntelSet ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        threatIntelSetId: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description(
              'The unique ID that specifies the ThreatIntelSet that you want to update.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
            v.description('The updated URI of the file that contains the ThreateIntelSet.'),
          ),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateThreatIntelSetResponseSchema),
  deleteDetectorDetectorIdThreatintelsetThreatIntelSetId: oc
    .route({
      method: 'DELETE',
      path: '/detector/{detectorId}/threatintelset/{threatIntelSetId}',
      description: 'Deletes the ThreatIntelSet specified by the ThreatIntelSet ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        threatIntelSetId: v.string(),
      }),
    )
    .output(DeleteThreatIntelSetResponseSchema),
  postDetectorDetectorIdMalwareScans: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/malware-scans',
      description:
        '<p>Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all the member accounts.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
            ),
          ),
        ),
        filterCriteria: v.optional(
          v.pipe(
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
            v.description(
              'Represents the criteria to be used in the filter for describing scan entries.',
            ),
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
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
          ),
        ),
      }),
    )
    .output(DescribeMalwareScansResponseSchema),
  getDetectorDetectorIdAdmin: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/admin',
      description:
        '<p>Returns information about the account selected as the delegated administrator for GuardDuty.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(DescribeOrganizationConfigurationResponseSchema),
  postDetectorDetectorIdAdmin: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/admin',
      description:
        '<p>Configures the delegated administrator account with the provided values. You must provide the value for either <code>autoEnableOrganizationMembers</code> or <code>autoEnable</code>. </p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        autoEnable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>',
            ),
          ),
        ),
        dataSources: v.optional(
          v.pipe(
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
          ),
        ),
        features: v.optional(
          v.pipe(
            v.array(OrganizationFeatureConfigurationSchema),
            v.description('A list of features that will be configured for the organization.'),
          ),
        ),
        autoEnableOrganizationMembers: v.optional(
          v.pipe(
            v.picklist(['NEW', 'ALL', 'NONE']),
            v.description(
              '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateOrganizationConfigurationResponseSchema),
  postAdminDisable: oc
    .route({
      method: 'POST',
      path: '/admin/disable',
      description:
        'Disables an Amazon Web Services account within the Organization as the GuardDuty delegated administrator.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        adminAccountId: v.pipe(
          v.string(),
          v.description(
            'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
          ),
        ),
      }),
    )
    .output(DisableOrganizationAdminAccountResponseSchema),
  postDetectorDetectorIdAdministratorDisassociate: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/administrator/disassociate',
      description:
        "<p>Disassociates the current GuardDuty member account from its administrator account.</p> <p>With <code>autoEnableOrganizationMembers</code> configuration for your organization set to <code>ALL</code>, you'll receive an error if you attempt to disable GuardDuty in a member account.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(DisassociateFromAdministratorAccountResponseSchema),
  postDetectorDetectorIdMasterDisassociate: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/master/disassociate',
      description:
        'Disassociates the current GuardDuty member account from its administrator account.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(DisassociateFromMasterAccountResponseSchema),
  postDetectorDetectorIdMemberDisassociate: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member/disassociate',
      description:
        "<p>Disassociates GuardDuty member accounts (to the current administrator account) specified by the account IDs.</p> <p>With <code>autoEnableOrganizationMembers</code> configuration for your organization set to <code>ALL</code>, you'll receive an error if you attempt to disassociate a member account before removing them from your Amazon Web Services organization.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
          ),
        ),
      }),
    )
    .output(DisassociateMembersResponseSchema),
  postAdminEnable: oc
    .route({
      method: 'POST',
      path: '/admin/enable',
      description:
        'Enables an Amazon Web Services account within the organization as the GuardDuty delegated administrator.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        adminAccountId: v.pipe(
          v.string(),
          v.description(
            'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
          ),
        ),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema),
  postDetectorDetectorIdCoverageStatistics: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/coverage/statistics',
      description:
        'Retrieves aggregated statistics for your account. If you are a GuardDuty administrator, you can retrieve the statistics for all the resources associated with the active member accounts in your organization who have enabled EKS Runtime Monitoring and have the GuardDuty agent running on their EKS nodes.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterCriteria: v.optional(
          v.pipe(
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
          ),
        ),
        statisticsType: v.pipe(
          v.array(CoverageStatisticsTypeSchema),
          v.description('Represents the statistics type used to aggregate the coverage details.'),
        ),
      }),
    )
    .output(GetCoverageStatisticsResponseSchema),
  postDetectorDetectorIdFindingsGet: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/findings/get',
      description: 'Describes Amazon GuardDuty findings specified by finding IDs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings that you want to retrieve.'),
        ),
        sortCriteria: v.optional(
          v.pipe(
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
          ),
        ),
      }),
    )
    .output(GetFindingsResponseSchema),
  postDetectorDetectorIdFindingsStatistics: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/findings/statistics',
      description: 'Lists Amazon GuardDuty findings statistics for the specified detector ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        findingStatisticTypes: v.pipe(
          v.pipe(v.array(FindingStatisticTypeSchema), v.minLength(0), v.maxLength(10)),
          v.description('The types of finding statistics to retrieve.'),
        ),
        findingCriteria: v.optional(
          v.pipe(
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
          ),
        ),
      }),
    )
    .output(GetFindingsStatisticsResponseSchema),
  getInvitationCount: oc
    .route({
      method: 'GET',
      path: '/invitation/count',
      description:
        'Returns the count of all GuardDuty membership invitations that were sent to the current member account except the currently accepted invitation.',
      successDescription: 'Success',
    })
    .output(GetInvitationsCountResponseSchema),
  getDetectorDetectorIdMalwareScanSettings: oc
    .route({
      method: 'GET',
      path: '/detector/{detectorId}/malware-scan-settings',
      description:
        '<p>Returns the details of the malware scan settings.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(GetMalwareScanSettingsResponseSchema),
  postDetectorDetectorIdMalwareScanSettings: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/malware-scan-settings',
      description:
        '<p>Updates the malware scan settings.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        scanResourceCriteria: v.optional(
          v.pipe(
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
          ),
        ),
        ebsSnapshotPreservation: v.optional(
          v.pipe(
            v.picklist(['NO_RETENTION', 'RETENTION_WITH_FINDING']),
            v.description('An enum value representing possible snapshot preservation settings.'),
          ),
        ),
      }),
    )
    .output(UpdateMalwareScanSettingsResponseSchema),
  postDetectorDetectorIdMemberDetectorGet: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member/detector/get',
      description:
        '<p>Describes which data sources are enabled for the member account\'s detector.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('The account ID of the member account.'),
        ),
      }),
    )
    .output(GetMemberDetectorsResponseSchema),
  postDetectorDetectorIdMemberGet: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member/get',
      description:
        'Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified by the account IDs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the GuardDuty member accounts that you want to describe.',
          ),
        ),
      }),
    )
    .output(GetMembersResponseSchema),
  postDetectorDetectorIdFreeTrialDaysRemaining: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/freeTrial/daysRemaining',
      description:
        'Provides the number of days left for each data source used in the free trial period.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.optional(
          v.pipe(
            v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
            v.description('A list of account identifiers of the GuardDuty member account.'),
          ),
        ),
      }),
    )
    .output(GetRemainingFreeTrialDaysResponseSchema),
  postDetectorDetectorIdUsageStatistics: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/usage/statistics',
      description:
        'Lists Amazon GuardDuty usage statistics over the last 30 days for the specified detector ID. For newly enabled detectors or data sources, the cost returned will include only the usage so far under 30 days. This may differ from the cost metrics in the console, which project usage over 30 days to provide a monthly cost estimate. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/monitoring_costs.html#usage-calculations">Understanding How Usage Costs are Calculated</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        usageStatisticsType: v.pipe(
          v.picklist([
            'SUM_BY_ACCOUNT',
            'SUM_BY_DATA_SOURCE',
            'SUM_BY_RESOURCE',
            'TOP_RESOURCES',
            'SUM_BY_FEATURES',
          ]),
          v.description('The type of usage statistics to retrieve.'),
        ),
        usageCriteria: v.pipe(
          v.partial(
            v.object({
              AccountIds: v.intersect([
                AccountIdsSchema,
                v.pipe(
                  v.any(),
                  v.description('The account IDs to aggregate usage statistics from.'),
                ),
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
        ),
        unit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description('The maximum number of results to return in the response.'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
            ),
          ),
        ),
      }),
    )
    .output(GetUsageStatisticsResponseSchema),
  postDetectorDetectorIdMemberInvite: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member/invite',
      description:
        "Invites other Amazon Web Services accounts (created as members of the current Amazon Web Services account by CreateMembers) to enable GuardDuty, and allow the current Amazon Web Services account to view and manage these accounts' findings on their behalf as the GuardDuty administrator account.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
          ),
        ),
        disableEmailNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
            ),
          ),
        ),
      }),
    )
    .output(InviteMembersResponseSchema),
  postDetectorDetectorIdCoverage: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/coverage',
      description:
        "<p>Lists coverage details for your GuardDuty account. If you're a GuardDuty administrator, you can retrieve all resources associated with the active member accounts in your organization.</p> <p>Make sure the accounts have EKS Runtime Monitoring enabled and GuardDuty agent running on their EKS nodes.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description('The maximum number of results to return in the response.'),
          ),
        ),
        filterCriteria: v.optional(
          v.pipe(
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
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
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
            v.description(
              'Information about the sorting criteria used in the coverage statistics.',
            ),
          ),
        ),
      }),
    )
    .output(ListCoverageResponseSchema),
  postDetectorDetectorIdFindings: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/findings',
      description: 'Lists Amazon GuardDuty findings for the specified detector ID.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        findingCriteria: v.optional(
          v.pipe(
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
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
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
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description(
              'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
            ),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
            ),
          ),
        ),
      }),
    )
    .output(ListFindingsResponseSchema),
  getInvitation: oc
    .route({
      method: 'GET',
      path: '/invitation',
      description:
        'Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListInvitationsResponseSchema),
  getAdmin: oc
    .route({
      method: 'GET',
      path: '/admin',
      description: 'Lists the accounts configured as GuardDuty delegated administrators.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListOrganizationAdminAccountsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description:
        'Lists tags for a resource. Tagging is currently supported for detectors, finding filters, IP sets, and threat intel sets, with a limit of 50 tags per resource. When invoked, this operation returns all assigned tags for a given resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_\/.-]{0,63}:\d+:detector\/[A-Za-z0-9_\/.-]{32,264}$/,
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds tags to a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_\/.-]{0,63}:\d+:detector\/[A-Za-z0-9_\/.-]{32,264}$/,
          ),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags to be added to a resource.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postDetectorDetectorIdMemberStart: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member/start',
      description:
        'Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart monitoring of accounts that you stopped monitoring with the <a href="https://docs.aws.amazon.com/guardduty/latest/APIReference/API_StopMonitoringMembers.html">StopMonitoringMembers</a> operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of account IDs of the GuardDuty member accounts to start monitoring.',
          ),
        ),
      }),
    )
    .output(StartMonitoringMembersResponseSchema),
  postDetectorDetectorIdMemberStop: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member/stop',
      description:
        "<p>Stops GuardDuty monitoring for the specified member accounts. Use the <code>StartMonitoringMembers</code> operation to restart monitoring for those accounts.</p> <p>With <code>autoEnableOrganizationMembers</code> configuration for your organization set to <code>ALL</code>, you'll receive an error if you attempt to stop monitoring the member accounts in your organization.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of account IDs for the member accounts to stop monitoring.'),
        ),
      }),
    )
    .output(StopMonitoringMembersResponseSchema),
  postDetectorDetectorIdFindingsUnarchive: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/findings/unarchive',
      description: 'Unarchives GuardDuty findings specified by the <code>findingIds</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings to unarchive.'),
        ),
      }),
    )
    .output(UnarchiveFindingsResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes tags from a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:[A-Za-z_.-]{1,20}:guardduty:[A-Za-z0-9_\/.-]{0,63}:\d+:detector\/[A-Za-z0-9_\/.-]{32,264}$/,
          ),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postDetectorDetectorIdFindingsFeedback: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/findings/feedback',
      description: 'Marks the specified GuardDuty findings as useful or not useful.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings that you want to mark as useful or not useful.'),
        ),
        feedback: v.pipe(
          v.picklist(['USEFUL', 'NOT_USEFUL']),
          v.description('The feedback for the finding.'),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description('Additional feedback about the GuardDuty findings.')),
        ),
      }),
    )
    .output(UpdateFindingsFeedbackResponseSchema),
  postDetectorDetectorIdMemberDetectorUpdate: oc
    .route({
      method: 'POST',
      path: '/detector/{detectorId}/member/detector/update',
      description:
        '<p>Contains information on member accounts to be updated.</p> <p>There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see <a href="https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_regions.html">Regions and endpoints</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of member account IDs to be updated.'),
        ),
        dataSources: v.optional(
          v.pipe(
            v.partial(
              v.object({
                S3Logs: v.intersect([
                  S3LogsConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether S3 data event logs are enabled as a data source.',
                    ),
                  ),
                ]),
                Kubernetes: v.intersect([
                  KubernetesConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                    ),
                  ),
                ]),
                MalwareProtection: v.intersect([
                  MalwareProtectionConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Describes whether Malware Protection is enabled as a data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Contains information about which data sources are enabled.'),
          ),
        ),
        features: v.optional(
          v.pipe(
            v.array(MemberFeaturesConfigurationSchema),
            v.description(
              'A list of features that will be updated for the specified member accounts.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateMemberDetectorsResponseSchema),
}
