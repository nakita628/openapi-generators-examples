import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ detectorId: z.string().min(1).max(300) }))
    .output(GetAdministratorAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdministrator: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        administratorId: z
          .string()
          .meta({
            description:
              "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          }),
        invitationId: z
          .string()
          .meta({
            description:
              'The value that is used to validate the administrator account to the member account.',
          }),
      }),
    )
    .output(AcceptAdministratorInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMaster: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300) }))
    .output(GetMasterAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMaster: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        masterId: z
          .string()
          .meta({
            description:
              "The account ID of the GuardDuty administrator account whose invitation you're accepting.",
          }),
        invitationId: z
          .string()
          .meta({
            description:
              'The value that is used to validate the administrator account to the member account.',
          }),
      }),
    )
    .output(AcceptInvitationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsArchive: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        findingIds: z
          .array(FindingIdSchema)
          .min(0)
          .max(50)
          .meta({ description: 'The IDs of the findings that you want to archive.' }),
      }),
    )
    .output(ArchiveFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetector: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDetectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetector: t.procedure
    .input(
      z.object({
        enable: z
          .boolean()
          .meta({
            description: 'A Boolean value that specifies whether the detector is to be enabled.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the create request.' })
          .exactOptional(),
        findingPublishingFrequency: z
          .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
          .meta({
            description: 'A value that specifies how frequently updated findings are exported.',
          })
          .exactOptional(),
        dataSources: z
          .object({
            S3Logs: z
              .intersection(
                S3LogsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
              )
              .exactOptional(),
            Kubernetes: z
              .intersection(
                KubernetesConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
              )
              .exactOptional(),
            MalwareProtection: z
              .intersection(
                MalwareProtectionConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about which data sources are enabled.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be added to a new detector resource.' })
          .exactOptional(),
        features: z
          .array(DetectorFeatureConfigurationSchema)
          .meta({ description: 'A list of features that will be configured for the detector.' })
          .exactOptional(),
      }),
    )
    .output(CreateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdFilter: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListFiltersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFilter: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        name: z
          .string()
          .min(3)
          .max(64)
          .meta({
            description:
              'The name of the filter. Valid characters include period (.), underscore (_), dash (-), and alphanumeric characters. A whitespace is considered to be an invalid character.',
          }),
        description: z
          .string()
          .min(0)
          .max(512)
          .meta({
            description:
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          })
          .exactOptional(),
        action: z
          .enum(['NOOP', 'ARCHIVE'])
          .meta({
            description:
              'Specifies the action that is to be applied to the findings that match the filter.',
          })
          .exactOptional(),
        rank: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          })
          .exactOptional(),
        findingCriteria: z
          .object({
            Criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for querying findings.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the create request.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be added to a new filter resource.' })
          .exactOptional(),
      }),
    )
    .output(CreateFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdIpset: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListIPSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdIpset: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        name: z
          .string()
          .min(1)
          .max(300)
          .meta({
            description:
              '<p>The user-friendly name to identify the IPSet.</p> <p> Allowed characters are alphanumeric, whitespace, dash (-), and underscores (_).</p>',
          }),
        format: z
          .enum(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'])
          .meta({ description: 'The format of the file that contains the IPSet.' }),
        location: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The URI of the file that contains the IPSet. ' }),
        activate: z
          .boolean()
          .meta({
            description:
              'A Boolean value that indicates whether GuardDuty is to start using the uploaded IPSet.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the create request.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be added to a new IP set resource.' })
          .exactOptional(),
      }),
    )
    .output(CreateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMember: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        onlyAssociated: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMember: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountDetails: z
          .array(AccountDetailSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account ID and email address pairs of the accounts that you want to associate with the GuardDuty administrator account.',
          }),
      }),
    )
    .output(CreateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdPublishingDestination: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPublishingDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdPublishingDestination: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        destinationType: z
          .literal('S3')
          .meta({
            description:
              'The type of resource for the publishing destination. Currently only Amazon S3 buckets are supported.',
          }),
        destinationProperties: z
          .object({
            DestinationArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
                  }),
              )
              .exactOptional(),
            KmsKeyArn: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The ARN of the KMS key to use for encryption.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the request.' })
          .exactOptional(),
      }),
    )
    .output(CreatePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsCreate: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        findingTypes: z
          .array(FindingTypeSchema)
          .min(0)
          .max(50)
          .meta({ description: 'The types of sample findings to generate.' })
          .exactOptional(),
      }),
    )
    .output(CreateSampleFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdThreatintelset: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListThreatIntelSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdThreatintelset: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        name: z
          .string()
          .min(1)
          .max(300)
          .meta({
            description:
              'A user-friendly ThreatIntelSet name displayed in all findings that are generated by activity that involves IP addresses included in this ThreatIntelSet.',
          }),
        format: z
          .enum(['TXT', 'STIX', 'OTX_CSV', 'ALIEN_VAULT', 'PROOF_POINT', 'FIRE_EYE'])
          .meta({ description: 'The format of the file that contains the ThreatIntelSet.' }),
        location: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The URI of the file that contains the ThreatIntelSet. ' }),
        activate: z
          .boolean()
          .meta({
            description:
              'A Boolean value that indicates whether GuardDuty is to start using the uploaded ThreatIntelSet.',
          }),
        clientToken: z
          .string()
          .min(0)
          .max(64)
          .meta({ description: 'The idempotency token for the create request.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be added to a new threat list resource.' })
          .exactOptional(),
      }),
    )
    .output(CreateThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorId: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300) }))
    .output(GetDetectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorId: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        enable: z
          .boolean()
          .meta({ description: 'Specifies whether the detector is enabled or not enabled.' })
          .exactOptional(),
        findingPublishingFrequency: z
          .enum(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS'])
          .meta({
            description:
              'An enum value that specifies how frequently findings are exported, such as to CloudWatch Events.',
          })
          .exactOptional(),
        dataSources: z
          .object({
            S3Logs: z
              .intersection(
                S3LogsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
              )
              .exactOptional(),
            Kubernetes: z
              .intersection(
                KubernetesConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
              )
              .exactOptional(),
            MalwareProtection: z
              .intersection(
                MalwareProtectionConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about which data sources are enabled.' })
          .exactOptional(),
        features: z
          .array(DetectorFeatureConfigurationSchema)
          .meta({ description: 'Provides the features that will be updated for the detector.' })
          .exactOptional(),
      }),
    )
    .output(UpdateDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorId: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300) }))
    .output(DeleteDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdFilterFilterName: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300), filterName: z.string() }))
    .output(GetFilterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFilterFilterName: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        filterName: z.string(),
        description: z
          .string()
          .min(0)
          .max(512)
          .meta({
            description:
              'The description of the filter. Valid characters include alphanumeric characters, and special characters such as hyphen, period, colon, underscore, parentheses (<code>{ }</code>, <code>[ ]</code>, and <code>( )</code>), forward slash, horizontal tab, vertical tab, newline, form feed, return, and whitespace.',
          })
          .exactOptional(),
        action: z
          .enum(['NOOP', 'ARCHIVE'])
          .meta({
            description:
              'Specifies the action that is to be applied to the findings that match the filter.',
          })
          .exactOptional(),
        rank: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              'Specifies the position of the filter in the list of current filters. Also specifies the order in which this filter is applied to the findings.',
          })
          .exactOptional(),
        findingCriteria: z
          .object({
            Criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for querying findings.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdFilterFilterName: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300), filterName: z.string() }))
    .output(DeleteFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdIpsetIpSetId: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300), ipSetId: z.string() }))
    .output(GetIPSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdIpsetIpSetId: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        ipSetId: z.string(),
        name: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The unique ID that specifies the IPSet that you want to update.' })
          .exactOptional(),
        location: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The updated URI of the file that contains the IPSet. ' })
          .exactOptional(),
        activate: z
          .boolean()
          .meta({
            description:
              'The updated Boolean value that specifies whether the IPSet is active or not.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdIpsetIpSetId: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300), ipSetId: z.string() }))
    .output(DeleteIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDelete: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the GuardDuty member accounts that you want to delete.',
          }),
      }),
    )
    .output(DeleteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300), destinationId: z.string() }))
    .output(DescribePublishingDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        destinationId: z.string(),
        destinationProperties: z
          .object({
            DestinationArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the resource to publish to.</p> <p>To specify an S3 bucket folder use the following format: <code>arn:aws:s3:::DOC-EXAMPLE-BUCKET/myFolder/</code> </p>',
                  }),
              )
              .exactOptional(),
            KmsKeyArn: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The ARN of the KMS key to use for encryption.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains the Amazon Resource Name (ARN) of the resource to publish to, such as an S3 bucket, and the ARN of the KMS key to use to encrypt published findings.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdatePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdPublishingDestinationDestinationId: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300), destinationId: z.string() }))
    .output(DeletePublishingDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300), threatIntelSetId: z.string() }))
    .output(GetThreatIntelSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        threatIntelSetId: z.string(),
        name: z
          .string()
          .min(1)
          .max(300)
          .meta({
            description: 'The unique ID that specifies the ThreatIntelSet that you want to update.',
          })
          .exactOptional(),
        location: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The updated URI of the file that contains the ThreateIntelSet.' })
          .exactOptional(),
        activate: z
          .boolean()
          .meta({
            description:
              'The updated Boolean value that specifies whether the ThreateIntelSet is active or not.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDetectorDetectorIdThreatintelsetThreatIntelSetId: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300), threatIntelSetId: z.string() }))
    .output(DeleteThreatIntelSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMalwareScans: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50.',
          })
          .exactOptional(),
        filterCriteria: z
          .object({
            FilterCriterion: z
              .intersection(
                FilterCriterionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Represents the criteria to be used in the filter for describing scan entries.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            AttributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
              )
              .exactOptional(),
            OrderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for sorting findings.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeMalwareScansResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdAdmin: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeOrganizationConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdmin: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        autoEnable: z
          .boolean()
          .meta({
            description:
              '<p>Indicates whether to automatically enable member accounts in the organization.</p> <p>Even though this is still supported, we recommend using <code>AutoEnableOrganizationMembers</code> to achieve the similar results.</p>',
          })
          .exactOptional(),
        dataSources: z
          .object({
            S3Logs: z
              .intersection(
                OrganizationS3LogsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether S3 data event logs are enabled for new members of the organization.',
                  }),
              )
              .exactOptional(),
            Kubernetes: z
              .intersection(
                OrganizationKubernetesConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes the configuration of Kubernetes data sources for new members of the organization.',
                  }),
              )
              .exactOptional(),
            MalwareProtection: z
              .intersection(
                OrganizationMalwareProtectionConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes the configuration of Malware Protection for new members of the organization.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains information on which data sources will be configured to be automatically enabled for new members within the organization.',
          })
          .exactOptional(),
        features: z
          .array(OrganizationFeatureConfigurationSchema)
          .meta({ description: 'A list of features that will be configured for the organization.' })
          .exactOptional(),
        autoEnableOrganizationMembers: z
          .enum(['NEW', 'ALL', 'NONE'])
          .meta({
            description:
              '<p>Indicates the auto-enablement configuration of GuardDuty for the member accounts in the organization. </p> <ul> <li> <p> <code>NEW</code>: Indicates that when a new account joins the organization, they will have GuardDuty enabled automatically. </p> </li> <li> <p> <code>ALL</code>: Indicates that all accounts in the Amazon Web Services Organization have GuardDuty enabled automatically. This includes <code>NEW</code> accounts that join the organization and accounts that may have been suspended or removed from the organization in GuardDuty.</p> </li> <li> <p> <code>NONE</code>: Indicates that GuardDuty will not be automatically enabled for any accounts in the organization. GuardDuty must be managed for each account individually by the administrator.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateOrganizationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdAdministratorDisassociate: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300) }))
    .output(DisassociateFromAdministratorAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMasterDisassociate: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300) }))
    .output(DisassociateFromMasterAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDisassociate: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the GuardDuty member accounts that you want to disassociate from the administrator account.',
          }),
      }),
    )
    .output(DisassociateMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdCoverageStatistics: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        filterCriteria: z
          .object({
            FilterCriterion: z
              .intersection(
                CoverageFilterCriterionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents the criteria used in the filter.' })
          .exactOptional(),
        statisticsType: z
          .array(CoverageStatisticsTypeSchema)
          .meta({
            description: 'Represents the statistics type used to aggregate the coverage details.',
          }),
      }),
    )
    .output(GetCoverageStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsGet: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        findingIds: z
          .array(FindingIdSchema)
          .min(0)
          .max(50)
          .meta({ description: 'The IDs of the findings that you want to retrieve.' }),
        sortCriteria: z
          .object({
            AttributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
              )
              .exactOptional(),
            OrderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for sorting findings.',
          })
          .exactOptional(),
      }),
    )
    .output(GetFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsStatistics: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        findingStatisticTypes: z
          .array(FindingStatisticTypeSchema)
          .min(0)
          .max(10)
          .meta({ description: 'The types of finding statistics to retrieve.' }),
        findingCriteria: z
          .object({
            Criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for querying findings.',
          })
          .exactOptional(),
      }),
    )
    .output(GetFindingsStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDetectorDetectorIdMalwareScanSettings: t.procedure
    .input(z.object({ detectorId: z.string().min(1).max(300) }))
    .output(GetMalwareScanSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMalwareScanSettings: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        scanResourceCriteria: z
          .object({
            Include: z
              .intersection(
                ScanCriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents condition that when matched will allow a malware scan for a certain resource.',
                  }),
              )
              .exactOptional(),
            Exclude: z
              .intersection(
                ScanCriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents condition that when matched will prevent a malware scan for a certain resource.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Contains information about criteria used to filter resources before triggering malware scan.',
          })
          .exactOptional(),
        ebsSnapshotPreservation: z
          .enum(['NO_RETENTION', 'RETENTION_WITH_FINDING'])
          .meta({
            description: 'An enum value representing possible snapshot preservation settings.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateMalwareScanSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDetectorGet: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The account ID of the member account.' }),
      }),
    )
    .output(GetMemberDetectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberGet: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the GuardDuty member accounts that you want to describe.',
          }),
      }),
    )
    .output(GetMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFreeTrialDaysRemaining: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of account identifiers of the GuardDuty member account.' })
          .exactOptional(),
      }),
    )
    .output(GetRemainingFreeTrialDaysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdUsageStatistics: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        usageStatisticsType: z
          .enum([
            'SUM_BY_ACCOUNT',
            'SUM_BY_DATA_SOURCE',
            'SUM_BY_RESOURCE',
            'TOP_RESOURCES',
            'SUM_BY_FEATURES',
          ])
          .meta({ description: 'The type of usage statistics to retrieve.' }),
        usageCriteria: z
          .object({
            AccountIds: z
              .intersection(
                AccountIdsSchema,
                z
                  .any()
                  .meta({ description: 'The account IDs to aggregate usage statistics from.' }),
              )
              .exactOptional(),
            DataSources: z
              .intersection(
                DataSourceListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The data sources to aggregate usage statistics from.This parameter is deprecated, use Features instead',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            Resources: z
              .intersection(
                ResourceListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The resources to aggregate usage statistics from. Only accepts exact resource names.',
                  }),
              )
              .exactOptional(),
            Features: z
              .intersection(
                UsageFeatureListSchema,
                z.any().meta({ description: 'The features to aggregate usage statistics from.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used to query usage statistics.',
          }),
        unit: z
          .string()
          .meta({
            description:
              'The currency unit you would like to view your usage statistics in. Current valid values are USD.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The maximum number of results to return in the response.' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          })
          .exactOptional(),
      }),
    )
    .output(GetUsageStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberInvite: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the accounts that you want to invite to GuardDuty as members.',
          }),
        disableEmailNotification: z
          .boolean()
          .meta({
            description:
              'A Boolean value that specifies whether you want to disable email notification to the accounts that you are inviting to GuardDuty as members.',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              "The invitation message that you want to send to the accounts that you're inviting to GuardDuty as members.",
          })
          .exactOptional(),
      }),
    )
    .output(InviteMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdCoverage: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The maximum number of results to return in the response.' })
          .exactOptional(),
        filterCriteria: z
          .object({
            FilterCriterion: z
              .intersection(
                CoverageFilterCriterionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a condition that when matched will be added to the response of the operation.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Represents the criteria used in the filter.' })
          .exactOptional(),
        sortCriteria: z
          .object({
            AttributeName: z
              .intersection(
                CoverageSortKeySchema,
                z
                  .any()
                  .meta({
                    description: 'Represents the field name used to sort the coverage details.',
                  }),
              )
              .exactOptional(),
            OrderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description: 'The order in which the sorted findings are to be displayed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Information about the sorting criteria used in the coverage statistics.',
          })
          .exactOptional(),
      }),
    )
    .output(ListCoverageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindings: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        findingCriteria: z
          .object({
            Criterion: z
              .intersection(
                CriterionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents a map of finding properties that match specified conditions and values when querying findings.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for querying findings.',
          })
          .exactOptional(),
        sortCriteria: z
          .object({
            AttributeName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Represents the finding attribute, such as <code>accountId</code>, that sorts the findings.',
                  }),
              )
              .exactOptional(),
            OrderBy: z
              .intersection(
                OrderBySchema,
                z
                  .any()
                  .meta({
                    description: 'The order by which the sorted findings are to be displayed.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the criteria used for sorting findings.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({
            description:
              'You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              'You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data.',
          })
          .exactOptional(),
      }),
    )
    .output(ListFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberStart: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of account IDs of the GuardDuty member accounts to start monitoring.',
          }),
      }),
    )
    .output(StartMonitoringMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberStop: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({
            description: 'A list of account IDs for the member accounts to stop monitoring.',
          }),
      }),
    )
    .output(StopMonitoringMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsUnarchive: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        findingIds: z
          .array(FindingIdSchema)
          .min(0)
          .max(50)
          .meta({ description: 'The IDs of the findings to unarchive.' }),
      }),
    )
    .output(UnarchiveFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdFindingsFeedback: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        findingIds: z
          .array(FindingIdSchema)
          .min(0)
          .max(50)
          .meta({
            description: 'The IDs of the findings that you want to mark as useful or not useful.',
          }),
        feedback: z
          .enum(['USEFUL', 'NOT_USEFUL'])
          .meta({ description: 'The feedback for the finding.' }),
        comments: z
          .string()
          .meta({ description: 'Additional feedback about the GuardDuty findings.' })
          .exactOptional(),
      }),
    )
    .output(UpdateFindingsFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDetectorDetectorIdMemberDetectorUpdate: t.procedure
    .input(
      z.object({
        detectorId: z.string().min(1).max(300),
        accountIds: z
          .array(AccountIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of member account IDs to be updated.' }),
        dataSources: z
          .object({
            S3Logs: z
              .intersection(
                S3LogsConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether S3 data event logs are enabled as a data source.',
                  }),
              )
              .exactOptional(),
            Kubernetes: z
              .intersection(
                KubernetesConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether any Kubernetes logs are enabled as data sources.',
                  }),
              )
              .exactOptional(),
            MalwareProtection: z
              .intersection(
                MalwareProtectionConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Describes whether Malware Protection is enabled as a data source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about which data sources are enabled.' })
          .exactOptional(),
        features: z
          .array(MemberFeaturesConfigurationSchema)
          .meta({
            description:
              'A list of features that will be updated for the specified member accounts.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateMemberDetectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
