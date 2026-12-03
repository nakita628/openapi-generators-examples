import { initTRPC, TRPCError } from '@trpc/server'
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
  DeleteDetectorResponseSchema,
  DeleteFilterResponseSchema,
  DeleteIPSetResponseSchema,
  DeleteMembersResponseSchema,
  DeletePublishingDestinationResponseSchema,
  DeleteThreatIntelSetResponseSchema,
  DescribeMalwareScansResponseSchema,
  DescribeOrganizationConfigurationResponseSchema,
  DescribePublishingDestinationResponseSchema,
  DetectorFeatureConfigurationSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  DisassociateMembersResponseSchema,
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
  ListMembersResponseSchema,
  ListPublishingDestinationsResponseSchema,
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
  TagValueSchema,
  UnarchiveFindingsResponseSchema,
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
} from '../components'

const t = initTRPC.create()

export const detectorRouter = t.router({
  getDetectorDetectorIdAdministrator: t.procedure
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(GetAdministratorAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdministrator: t.procedure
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
    .output(AcceptAdministratorInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMaster: t.procedure
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(GetMasterAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMaster: t.procedure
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
    .output(AcceptInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsArchive: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings that you want to archive.'),
        ),
      }),
    )
    .output(ArchiveFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetector: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListDetectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetector: t.procedure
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
    .output(CreateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdFilter: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFilter: t.procedure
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
    .output(CreateFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdIpset: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListIPSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdIpset: t.procedure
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
    .output(CreateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMember: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        nextToken: v.optional(v.string()),
        onlyAssociated: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMember: t.procedure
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
    .output(CreateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdPublishingDestination: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListPublishingDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdPublishingDestination: t.procedure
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
    .output(CreatePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsCreate: t.procedure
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
    .output(CreateSampleFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdThreatintelset: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListThreatIntelSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdThreatintelset: t.procedure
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
    .output(CreateThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorId: t.procedure
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(GetDetectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorId: t.procedure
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
    .output(UpdateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorId: t.procedure
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(DeleteDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdFilterFilterName: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterName: v.string(),
      }),
    )
    .output(GetFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFilterFilterName: t.procedure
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
    .output(UpdateFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdFilterFilterName: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        filterName: v.string(),
      }),
    )
    .output(DeleteFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdIpsetIpSetId: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        ipSetId: v.string(),
      }),
    )
    .output(GetIPSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdIpsetIpSetId: t.procedure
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
    .output(UpdateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdIpsetIpSetId: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        ipSetId: v.string(),
      }),
    )
    .output(DeleteIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDelete: t.procedure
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
    .output(DeleteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationId: v.string(),
      }),
    )
    .output(DescribePublishingDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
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
    .output(UpdatePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        destinationId: v.string(),
      }),
    )
    .output(DeletePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        threatIntelSetId: v.string(),
      }),
    )
    .output(GetThreatIntelSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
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
    .output(UpdateThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        threatIntelSetId: v.string(),
      }),
    )
    .output(DeleteThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMalwareScans: t.procedure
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
    .output(DescribeMalwareScansResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdAdmin: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(DescribeOrganizationConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdmin: t.procedure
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
    .output(UpdateOrganizationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdministratorDisassociate: t.procedure
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(DisassociateFromAdministratorAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMasterDisassociate: t.procedure
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(DisassociateFromMasterAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDisassociate: t.procedure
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
    .output(DisassociateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdCoverageStatistics: t.procedure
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
    .output(GetCoverageStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsGet: t.procedure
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
    .output(GetFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsStatistics: t.procedure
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
    .output(GetFindingsStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMalwareScanSettings: t.procedure
    .input(v.object({ detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)) }))
    .output(GetMalwareScanSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMalwareScanSettings: t.procedure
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
    .output(UpdateMalwareScanSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDetectorGet: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('The account ID of the member account.'),
        ),
      }),
    )
    .output(GetMemberDetectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberGet: t.procedure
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
    .output(GetMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFreeTrialDaysRemaining: t.procedure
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
    .output(GetRemainingFreeTrialDaysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdUsageStatistics: t.procedure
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
    .output(GetUsageStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberInvite: t.procedure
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
    .output(InviteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdCoverage: t.procedure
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
    .output(ListCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindings: t.procedure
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
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberStart: t.procedure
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
    .output(StartMonitoringMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberStop: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        accountIds: v.pipe(
          v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of account IDs for the member accounts to stop monitoring.'),
        ),
      }),
    )
    .output(StopMonitoringMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsUnarchive: t.procedure
    .input(
      v.object({
        detectorId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(300)),
        findingIds: v.pipe(
          v.pipe(v.array(FindingIdSchema), v.minLength(0), v.maxLength(50)),
          v.description('The IDs of the findings to unarchive.'),
        ),
      }),
    )
    .output(UnarchiveFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsFeedback: t.procedure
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
    .output(UpdateFindingsFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDetectorUpdate: t.procedure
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
    .output(UpdateMemberDetectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
