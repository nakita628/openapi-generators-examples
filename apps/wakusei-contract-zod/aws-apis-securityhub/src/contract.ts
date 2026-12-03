import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptAdministratorInvitationResponseSchema,
  AcceptInvitationResponseSchema,
  AccountDetailsSchema,
  AwsSecurityFindingIdentifierSchema,
  AwsSecurityFindingSchema,
  BatchDisableStandardsResponseSchema,
  BatchEnableStandardsResponseSchema,
  BatchGetSecurityControlsResponseSchema,
  BatchGetStandardsControlAssociationsResponseSchema,
  BatchImportFindingsResponseSchema,
  BatchUpdateFindingsResponseSchema,
  BatchUpdateStandardsControlAssociationsResponseSchema,
  BooleanFilterListSchema,
  CreateActionTargetResponseSchema,
  CreateFindingAggregatorResponseSchema,
  CreateInsightResponseSchema,
  CreateMembersResponseSchema,
  DateFilterListSchema,
  DeclineInvitationsResponseSchema,
  DeleteActionTargetResponseSchema,
  DeleteFindingAggregatorResponseSchema,
  DeleteInsightResponseSchema,
  DeleteInvitationsResponseSchema,
  DeleteMembersResponseSchema,
  DescribeActionTargetsResponseSchema,
  DescribeHubResponseSchema,
  DescribeOrganizationConfigurationResponseSchema,
  DescribeProductsResponseSchema,
  DescribeStandardsControlsResponseSchema,
  DescribeStandardsResponseSchema,
  DisableImportFindingsForProductResponseSchema,
  DisableOrganizationAdminAccountResponseSchema,
  DisableSecurityHubResponseSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  DisassociateMembersResponseSchema,
  DoubleSchema,
  EnableImportFindingsForProductResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  EnableSecurityHubResponseSchema,
  GetAdministratorAccountResponseSchema,
  GetEnabledStandardsResponseSchema,
  GetFindingAggregatorResponseSchema,
  GetFindingsResponseSchema,
  GetInsightResultsResponseSchema,
  GetInsightsResponseSchema,
  GetInvitationsCountResponseSchema,
  GetMasterAccountResponseSchema,
  GetMembersResponseSchema,
  InviteMembersResponseSchema,
  IpFilterListSchema,
  KeywordFilterListSchema,
  ListEnabledProductsForImportResponseSchema,
  ListFindingAggregatorsResponseSchema,
  ListInvitationsResponseSchema,
  ListMembersResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  ListSecurityControlDefinitionsResponseSchema,
  ListStandardsControlAssociationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MapFilterListSchema,
  NonEmptyStringSchema,
  NumberFilterListSchema,
  RatioScaleSchema,
  RelatedFindingSchema,
  SeverityLabelSchema,
  SortCriterionSchema,
  StandardsControlAssociationIdSchema,
  StandardsControlAssociationUpdateSchema,
  StandardsSubscriptionRequestSchema,
  StringFilterListSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateActionTargetResponseSchema,
  UpdateFindingAggregatorResponseSchema,
  UpdateFindingsResponseSchema,
  UpdateInsightResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
  UpdateSecurityHubConfigurationResponseSchema,
  UpdateStandardsControlResponseSchema,
  WorkflowStatusSchema,
} from './components'

export const contract = {
  getAdministrator: oc
    .route({
      method: 'GET',
      path: '/administrator',
      description:
        '<p>Provides the details for the Security Hub administrator account for the current member account.</p> <p>Can be used by both member accounts that are managed using Organizations and accounts that were invited manually.</p>',
      successDescription: 'Success',
    })
    .output(GetAdministratorAccountResponseSchema),
  postAdministrator: oc
    .route({
      method: 'POST',
      path: '/administrator',
      description:
        '<p>Accepts the invitation to be a member account and be monitored by the Security Hub administrator account that the invitation was sent from.</p> <p>This operation is only used by member accounts that are not added through Organizations.</p> <p>When the member account accepts the invitation, permission is granted to the administrator account to view findings generated in the member account.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AdministratorId: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The account ID of the Security Hub administrator account that sent the invitation.',
          }),
        InvitationId: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The identifier of the invitation sent from the Security Hub administrator account.',
          }),
      }),
    )
    .output(AcceptAdministratorInvitationResponseSchema),
  getMaster: oc
    .route({
      method: 'GET',
      path: '/master',
      description:
        '<p>This method is deprecated. Instead, use <code>GetAdministratorAccount</code>.</p> <p>The Security Hub console continues to use <code>GetMasterAccount</code>. It will eventually change to use <code>GetAdministratorAccount</code>. Any IAM policies that specifically control access to this function must continue to use <code>GetMasterAccount</code>. You should also add <code>GetAdministratorAccount</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>GetAdministratorAccount</code>.</p> <p>Provides the details for the Security Hub administrator account for the current member account.</p> <p>Can be used by both member accounts that are managed using Organizations and accounts that were invited manually.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .output(GetMasterAccountResponseSchema),
  postMaster: oc
    .route({
      method: 'POST',
      path: '/master',
      description:
        '<p>This method is deprecated. Instead, use <code>AcceptAdministratorInvitation</code>.</p> <p>The Security Hub console continues to use <code>AcceptInvitation</code>. It will eventually change to use <code>AcceptAdministratorInvitation</code>. Any IAM policies that specifically control access to this function must continue to use <code>AcceptInvitation</code>. You should also add <code>AcceptAdministratorInvitation</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>AcceptAdministratorInvitation</code>.</p> <p>Accepts the invitation to be a member account and be monitored by the Security Hub administrator account that the invitation was sent from.</p> <p>This operation is only used by member accounts that are not added through Organizations.</p> <p>When the member account accepts the invitation, permission is granted to the administrator account to view findings generated in the member account.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        MasterId: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The account ID of the Security Hub administrator account that sent the invitation.',
          }),
        InvitationId: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The identifier of the invitation sent from the Security Hub administrator account.',
          }),
      }),
    )
    .output(AcceptInvitationResponseSchema),
  postStandardsDeregister: oc
    .route({
      method: 'POST',
      path: '/standards/deregister',
      description:
        '<p>Disables the standards specified by the provided <code>StandardsSubscriptionArns</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html">Security Standards</a> section of the <i>Security Hub User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        StandardsSubscriptionArns: z
          .array(NonEmptyStringSchema)
          .min(1)
          .max(25)
          .meta({ description: 'The ARNs of the standards subscriptions to disable.' }),
      }),
    )
    .output(BatchDisableStandardsResponseSchema),
  postStandardsRegister: oc
    .route({
      method: 'POST',
      path: '/standards/register',
      description:
        '<p>Enables the standards specified by the provided <code>StandardsArn</code>. To obtain the ARN for a standard, use the <code>DescribeStandards</code> operation.</p> <p>For more information, see the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html">Security Standards</a> section of the <i>Security Hub User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        StandardsSubscriptionRequests: z
          .array(StandardsSubscriptionRequestSchema)
          .min(1)
          .max(25)
          .meta({ description: 'The list of standards checks to enable.' }),
      }),
    )
    .output(BatchEnableStandardsResponseSchema),
  postSecurityControlsBatchGet: oc
    .route({
      method: 'POST',
      path: '/securityControls/batchGet',
      description:
        ' Provides details about a batch of security controls for the current Amazon Web Services account and Amazon Web Services Region. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SecurityControlIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
          }),
      }),
    )
    .output(BatchGetSecurityControlsResponseSchema),
  postAssociationsBatchGet: oc
    .route({
      method: 'POST',
      path: '/associations/batchGet',
      description:
        ' For a batch of security controls and standards, identifies whether each control is currently enabled or disabled in a standard. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        StandardsControlAssociationIds: z
          .array(StandardsControlAssociationIdSchema)
          .meta({
            description:
              ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This field is used to query the enablement status of a control in a specified standard. The security control ID or ARN is the same across standards. ',
          }),
      }),
    )
    .output(BatchGetStandardsControlAssociationsResponseSchema),
  postFindingsImport: oc
    .route({
      method: 'POST',
      path: '/findings/import',
      description:
        '<p>Imports security findings generated by a finding provider into Security Hub. This action is requested by the finding provider to import its findings into Security Hub.</p> <p> <code>BatchImportFindings</code> must be called by one of the following:</p> <ul> <li> <p>The Amazon Web Services account that is associated with a finding if you are using the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-custom-providers.html#securityhub-custom-providers-bfi-reqs">default product ARN</a> or are a partner sending findings from within a customer\'s Amazon Web Services account. In these cases, the identifier of the account that you are calling <code>BatchImportFindings</code> from needs to be the same as the <code>AwsAccountId</code> attribute for the finding.</p> </li> <li> <p>An Amazon Web Services account that Security Hub has allow-listed for an official partner integration. In this case, you can call <code>BatchImportFindings</code> from the allow-listed account and send findings from different customer accounts in the same batch.</p> </li> </ul> <p>The maximum allowed size for a finding is 240 Kb. An error is returned for any finding larger than 240 Kb.</p> <p>After a finding is created, <code>BatchImportFindings</code> cannot be used to update the following finding fields and objects, which Security Hub customers use to manage their investigation workflow.</p> <ul> <li> <p> <code>Note</code> </p> </li> <li> <p> <code>UserDefinedFields</code> </p> </li> <li> <p> <code>VerificationState</code> </p> </li> <li> <p> <code>Workflow</code> </p> </li> </ul> <p>Finding providers also should not use <code>BatchImportFindings</code> to update the following attributes.</p> <ul> <li> <p> <code>Confidence</code> </p> </li> <li> <p> <code>Criticality</code> </p> </li> <li> <p> <code>RelatedFindings</code> </p> </li> <li> <p> <code>Severity</code> </p> </li> <li> <p> <code>Types</code> </p> </li> </ul> <p>Instead, finding providers use <code>FindingProviderFields</code> to provide values for these attributes.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Findings: z
          .array(AwsSecurityFindingSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'A list of findings to import. To successfully import a finding, it must follow the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format.html">Amazon Web Services Security Finding Format</a>. Maximum of 100 findings per request.',
          }),
      }),
    )
    .output(BatchImportFindingsResponseSchema),
  patchFindingsBatchupdate: oc
    .route({
      method: 'PATCH',
      path: '/findings/batchupdate',
      description:
        '<p>Used by Security Hub customers to update information about their investigation into a finding. Requested by administrator accounts or member accounts. Administrator accounts can update findings for their account and their member accounts. Member accounts can update findings for their account.</p> <p>Updates from <code>BatchUpdateFindings</code> do not affect the value of <code>UpdatedAt</code> for a finding.</p> <p>Administrator and member accounts can use <code>BatchUpdateFindings</code> to update the following finding fields and objects.</p> <ul> <li> <p> <code>Confidence</code> </p> </li> <li> <p> <code>Criticality</code> </p> </li> <li> <p> <code>Note</code> </p> </li> <li> <p> <code>RelatedFindings</code> </p> </li> <li> <p> <code>Severity</code> </p> </li> <li> <p> <code>Types</code> </p> </li> <li> <p> <code>UserDefinedFields</code> </p> </li> <li> <p> <code>VerificationState</code> </p> </li> <li> <p> <code>Workflow</code> </p> </li> </ul> <p>You can configure IAM policies to restrict access to fields and field values. For example, you might not want member accounts to be able to suppress findings or change the finding severity. See <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/finding-update-batchupdatefindings.html#batchupdatefindings-configure-access">Configuring access to BatchUpdateFindings</a> in the <i>Security Hub User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        FindingIdentifiers: z
          .array(AwsSecurityFindingIdentifierSchema)
          .meta({
            description:
              '<p>The list of findings to update. <code>BatchUpdateFindings</code> can be used to update up to 100 findings at a time.</p> <p>For each finding, the list provides the finding identifier and the ARN of the finding provider.</p>',
          }),
        Note: z
          .object({
            Text: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'The updated note text.' }),
              )
              .exactOptional(),
            UpdatedBy: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'The principal that updated the note.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The updated note.' })
          .exactOptional(),
        Severity: z
          .object({
            Normalized: z
              .intersection(
                RatioScaleSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The normalized severity for the finding. This attribute is to be deprecated in favor of <code>Label</code>.</p> <p>If you provide <code>Normalized</code> and do not provide <code>Label</code>, <code>Label</code> is set automatically as follows.</p> <ul> <li> <p>0 - <code>INFORMATIONAL</code> </p> </li> <li> <p>1–39 - <code>LOW</code> </p> </li> <li> <p>40–69 - <code>MEDIUM</code> </p> </li> <li> <p>70–89 - <code>HIGH</code> </p> </li> <li> <p>90–100 - <code>CRITICAL</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Product: z
              .intersection(
                DoubleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The native severity as defined by the Amazon Web Services service or integrated partner product that generated the finding.',
                  }),
              )
              .exactOptional(),
            Label: z
              .intersection(
                SeverityLabelSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The severity value of the finding. The allowed values are the following.</p> <ul> <li> <p> <code>INFORMATIONAL</code> - No issue was found.</p> </li> <li> <p> <code>LOW</code> - The issue does not require action on its own.</p> </li> <li> <p> <code>MEDIUM</code> - The issue must be addressed but not urgently.</p> </li> <li> <p> <code>HIGH</code> - The issue must be addressed as a priority.</p> </li> <li> <p> <code>CRITICAL</code> - The issue must be remediated immediately to avoid it escalating.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Updates to the severity information for a finding.' })
          .exactOptional(),
        VerificationState: z
          .enum(['UNKNOWN', 'TRUE_POSITIVE', 'FALSE_POSITIVE', 'BENIGN_POSITIVE'])
          .meta({
            description:
              "<p>Indicates the veracity of a finding.</p> <p>The available values for <code>VerificationState</code> are as follows.</p> <ul> <li> <p> <code>UNKNOWN</code> – The default disposition of a security finding</p> </li> <li> <p> <code>TRUE_POSITIVE</code> – The security finding is confirmed</p> </li> <li> <p> <code>FALSE_POSITIVE</code> – The security finding was determined to be a false alarm</p> </li> <li> <p> <code>BENIGN_POSITIVE</code> – A special case of <code>TRUE_POSITIVE</code> where the finding doesn't pose any threat, is expected, or both</p> </li> </ul>",
          })
          .exactOptional(),
        Confidence: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              '<p>The updated value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
          })
          .exactOptional(),
        Criticality: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              '<p>The updated value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
          })
          .exactOptional(),
        Types: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              '<p>One or more finding types in the format of namespace/category/classifier that classify a finding.</p> <p>Valid namespace values are as follows.</p> <ul> <li> <p>Software and Configuration Checks</p> </li> <li> <p>TTPs</p> </li> <li> <p>Effects</p> </li> <li> <p>Unusual Behaviors</p> </li> <li> <p>Sensitive Data Identifications </p> </li> </ul>',
          })
          .exactOptional(),
        UserDefinedFields: z
          .record(z.string(), NonEmptyStringSchema)
          .meta({
            description:
              'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding.',
          })
          .exactOptional(),
        Workflow: z
          .object({
            Status: z
              .intersection(
                WorkflowStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The status of the investigation into the finding. The workflow status is specific to an individual finding. It does not affect the generation of new findings. For example, setting the workflow status to <code>SUPPRESSED</code> or <code>RESOLVED</code> does not prevent a new finding for the same issue.</p> <p>The allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets <code>WorkFlowStatus</code> from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p>The record state changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p>The compliance status changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that you notified the resource owner about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved.</p> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed. The finding is no longer updated.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Used to update information about the investigation into the finding.',
          })
          .exactOptional(),
        RelatedFindings: z
          .array(RelatedFindingSchema)
          .meta({ description: 'A list of findings that are related to the updated findings.' })
          .exactOptional(),
      }),
    )
    .output(BatchUpdateFindingsResponseSchema),
  patchAssociations: oc
    .route({
      method: 'PATCH',
      path: '/associations',
      description:
        ' For a batch of security controls and standards, this operation updates the enablement status of a control in a standard. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        StandardsControlAssociationUpdates: z
          .array(StandardsControlAssociationUpdateSchema)
          .meta({
            description:
              ' Updates the enablement status of a security control in a specified standard. ',
          }),
      }),
    )
    .output(BatchUpdateStandardsControlAssociationsResponseSchema),
  postActionTargets: oc
    .route({
      method: 'POST',
      path: '/actionTargets',
      description:
        '<p>Creates a custom action target in Security Hub.</p> <p>You can use custom actions on findings and insights in Security Hub to trigger target actions in Amazon CloudWatch Events.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description: 'The name of the custom action target. Can contain up to 20 characters.',
          }),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The description for the custom action target.' }),
        Id: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          }),
      }),
    )
    .output(CreateActionTargetResponseSchema),
  postFindingAggregatorCreate: oc
    .route({
      method: 'POST',
      path: '/findingAggregator/create',
      description:
        '<p>Used to enable finding aggregation. Must be called from the aggregation Region.</p> <p>For more details about cross-Region replication, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/finding-aggregation.html">Configuring finding aggregation</a> in the <i>Security Hub User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        RegionLinkingMode: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
          }),
        Regions: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region. </p>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateFindingAggregatorResponseSchema),
  postInsights: oc
    .route({
      method: 'POST',
      path: '/insights',
      description:
        '<p>Creates a custom insight in Security Hub. An insight is a consolidation of findings that relate to a security issue that requires attention or remediation.</p> <p>To group the related findings in the insight, use the <code>GroupByAttribute</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The name of the custom insight to create.' }),
        Filters: z
          .object({
            ProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
                  }),
              )
              .exactOptional(),
            AwsAccountId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID that a finding is generated in.',
                  }),
              )
              .exactOptional(),
            Id: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The security findings provider-specific identifier for a finding.',
                  }),
              )
              .exactOptional(),
            GeneratorId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
                  }),
              )
              .exactOptional(),
            Region: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Region from which the finding was generated.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
                  }),
              )
              .exactOptional(),
            FirstObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            LastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            CreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            UpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            SeverityProduct: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityNormalized: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "The label of a finding's severity." }),
              )
              .exactOptional(),
            Confidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
                  }),
              )
              .exactOptional(),
            Criticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
                  }),
              )
              .exactOptional(),
            Title: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's title." }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's description." }),
              )
              .exactOptional(),
            RecommendationText: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The recommendation of what to do about the issue described in a finding.',
                  }),
              )
              .exactOptional(),
            SourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A URL that links to a page about the current finding in the security-findings provider's solution.",
                  }),
              )
              .exactOptional(),
            ProductFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
                  }),
              )
              .exactOptional(),
            ProductName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            CompanyName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the findings provider (company) that owns the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            UserDefinedFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
                  }),
              )
              .exactOptional(),
            MalwareName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwarePath: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The filesystem path of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The state of the malware that was observed.' }),
              )
              .exactOptional(),
            NetworkDirection: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates the direction of network traffic associated with a finding.',
                  }),
              )
              .exactOptional(),
            NetworkProtocol: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The protocol of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourcePort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The source port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceMac: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source media access control (MAC) address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationPort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            ProcessName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the process.' }),
              )
              .exactOptional(),
            ProcessPath: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The path to the process executable.' }),
              )
              .exactOptional(),
            ProcessPid: z
              .intersection(
                NumberFilterListSchema,
                z.any().meta({ description: 'The process ID.' }),
              )
              .exactOptional(),
            ProcessParentPid: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
                  }),
              )
              .exactOptional(),
            ProcessLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ProcessTerminatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorValue: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The value of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorCategory: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The category of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorLastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A timestamp that identifies the last observation of a threat intelligence indicator.',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSource: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The source of the threat intelligence.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL for more details from the source of the threat intelligence.',
                  }),
              )
              .exactOptional(),
            ResourceType: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the type of the resource that details are provided for.',
                  }),
              )
              .exactOptional(),
            ResourceId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical identifier for the given resource type.' }),
              )
              .exactOptional(),
            ResourcePartition: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services partition name that the Region is assigned to.',
                  }),
              )
              .exactOptional(),
            ResourceRegion: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services external Region name where this resource is located.',
                  }),
              )
              .exactOptional(),
            ResourceTags: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The instance type of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Amazon Machine Image (AMI) ID of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV4Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv4 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV6Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv6 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceKeyName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The key name associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIamInstanceProfileArn: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The IAM profile ARN of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceVpcId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the VPC that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceSubnetId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the subnet that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The date and time the instance was launched.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical user ID of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The display name of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyUserName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyPrincipalName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the principal that is associated with an IAM access key.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The status of the IAM access key related to a finding.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyCreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The creation date/time of the IAM access key related to a finding.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamUserUserName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of an IAM user.' }),
              )
              .exactOptional(),
            ResourceContainerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the container related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The identifier of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ResourceDetailsOther: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The details of a resource that doesn't have a specific subfield for the resource type defined.",
                  }),
              )
              .exactOptional(),
            ComplianceStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
                  }),
              )
              .exactOptional(),
            VerificationState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The veracity of a finding.' }),
              )
              .exactOptional(),
            WorkflowState: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
                  }),
              )
              .exactOptional(),
            WorkflowStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            RecordState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The updated record state for the finding.' }),
              )
              .exactOptional(),
            RelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the solution that generated a related finding.',
                  }),
              )
              .exactOptional(),
            RelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The solution-generated identifier for a related finding.',
                  }),
              )
              .exactOptional(),
            NoteText: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The text of a note.' }),
              )
              .exactOptional(),
            NoteUpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The timestamp of when the note was updated.' }),
              )
              .exactOptional(),
            NoteUpdatedBy: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The principal that created a note.' }),
              )
              .exactOptional(),
            Keyword: z
              .intersection(
                KeywordFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'A keyword for a finding.The Keyword property is deprecated.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsConfidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsCriticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The finding identifier of a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the solution that generated a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The finding provider value for the severity label.' }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityOriginal: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: "The finding provider's original value for the severity." }),
              )
              .exactOptional(),
            FindingProviderFieldsTypes: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
                  }),
              )
              .exactOptional(),
            Sample: z
              .intersection(
                BooleanFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether or not sample findings are included in the filter results.',
                  }),
              )
              .exactOptional(),
            ComplianceSecurityControlId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
                  }),
              )
              .exactOptional(),
            ComplianceAssociatedStandardsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
          }),
        GroupByAttribute: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The attribute used to group the findings for the insight. The grouping attribute identifies the type of item that the insight applies to. For example, if an insight is grouped by resource identifier, then the insight produces a list of resource identifiers.',
          }),
      }),
    )
    .output(CreateInsightResponseSchema),
  getMembers: oc
    .route({
      method: 'GET',
      path: '/members',
      description:
        '<p>Lists details about all member accounts for the current Security Hub administrator account.</p> <p>The results include both member accounts that belong to an organization and member accounts that were invited manually.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OnlyAssociated: z.stringbool().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMembersResponseSchema),
  postMembers: oc
    .route({
      method: 'POST',
      path: '/members',
      description:
        '<p>Creates a member association in Security Hub between the specified accounts and the account used to make the request, which is the administrator account. If you are integrated with Organizations, then the administrator account is designated by the organization management account.</p> <p> <code>CreateMembers</code> is always used to add accounts that are not organization members.</p> <p>For accounts that are managed using Organizations, <code>CreateMembers</code> is only used in the following cases:</p> <ul> <li> <p>Security Hub is not configured to automatically add new organization accounts.</p> </li> <li> <p>The account was disassociated or deleted in Security Hub.</p> </li> </ul> <p>This action can only be used by an account that has Security Hub enabled. To enable Security Hub, you can use the <code>EnableSecurityHub</code> operation.</p> <p>For accounts that are not organization members, you create the account association and then send an invitation to the member account. To send the invitation, you use the <code>InviteMembers</code> operation. If the account owner accepts the invitation, the account becomes a member account in Security Hub.</p> <p>Accounts that are managed using Organizations do not receive an invitation. They automatically become a member account in Security Hub.</p> <ul> <li> <p>If the organization account does not have Security Hub enabled, then Security Hub and the default standards are automatically enabled. Note that Security Hub cannot be enabled automatically for the organization management account. The organization management account must enable Security Hub before the administrator account enables it as a member account.</p> </li> <li> <p>For organization accounts that already have Security Hub enabled, Security Hub does not make any other changes to those accounts. It does not change their enabled standards or controls.</p> </li> </ul> <p>A permissions policy is added that permits the administrator account to view the findings generated in the member account.</p> <p>To remove the association between the administrator and member accounts, use the <code>DisassociateFromMasterAccount</code> or <code>DisassociateMembers</code> operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountDetails: z
          .array(AccountDetailsSchema)
          .meta({
            description:
              'The list of accounts to associate with the Security Hub administrator account. For each account, the list includes the account ID and optionally the email address.',
          }),
      }),
    )
    .output(CreateMembersResponseSchema),
  postInvitationsDecline: oc
    .route({
      method: 'POST',
      path: '/invitations/decline',
      description:
        "<p>Declines invitations to become a member account.</p> <p>A prospective member account uses this operation to decline an invitation to become a member.</p> <p>This operation is only called by member accounts that aren't part of an organization. Organization accounts don't receive invitations.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'The list of prospective member account IDs for which to decline an invitation.',
          }),
      }),
    )
    .output(DeclineInvitationsResponseSchema),
  deleteActionTargetsActionTargetArn: oc
    .route({
      method: 'DELETE',
      path: '/actionTargets/{ActionTargetArn}',
      description:
        '<p>Deletes a custom action target from Security Hub.</p> <p>Deleting a custom action target does not affect any findings or insights that were already sent to Amazon CloudWatch Events using the custom action.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ ActionTargetArn: z.string().regex(/.*\S.*/) }))
    .output(DeleteActionTargetResponseSchema),
  patchActionTargetsActionTargetArn: oc
    .route({
      method: 'PATCH',
      path: '/actionTargets/{ActionTargetArn}',
      description: 'Updates the name and description of a custom action target in Security Hub.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ActionTargetArn: z.string().regex(/.*\S.*/),
        Name: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The updated name of the custom action target.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The updated description for the custom action target.' })
          .exactOptional(),
      }),
    )
    .output(UpdateActionTargetResponseSchema),
  deleteFindingAggregatorDeleteFindingAggregatorArn: oc
    .route({
      method: 'DELETE',
      path: '/findingAggregator/delete/{FindingAggregatorArn}',
      description:
        '<p>Deletes a finding aggregator. When you delete the finding aggregator, you stop finding aggregation.</p> <p>When you stop finding aggregation, findings that were already aggregated to the aggregation Region are still visible from the aggregation Region. New findings and finding updates are not aggregated. </p>',
      successDescription: 'Success',
    })
    .input(z.object({ FindingAggregatorArn: z.string().regex(/.*\S.*/) }))
    .output(DeleteFindingAggregatorResponseSchema),
  deleteInsightsInsightArn: oc
    .route({
      method: 'DELETE',
      path: '/insights/{InsightArn}',
      description: 'Deletes the insight specified by the <code>InsightArn</code>.',
      successDescription: 'Success',
    })
    .input(z.object({ InsightArn: z.string().regex(/.*\S.*/) }))
    .output(DeleteInsightResponseSchema),
  patchInsightsInsightArn: oc
    .route({
      method: 'PATCH',
      path: '/insights/{InsightArn}',
      description: 'Updates the Security Hub insight identified by the specified insight ARN.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InsightArn: z.string().regex(/.*\S.*/),
        Name: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The updated name for the insight.' })
          .exactOptional(),
        Filters: z
          .object({
            ProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
                  }),
              )
              .exactOptional(),
            AwsAccountId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID that a finding is generated in.',
                  }),
              )
              .exactOptional(),
            Id: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The security findings provider-specific identifier for a finding.',
                  }),
              )
              .exactOptional(),
            GeneratorId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
                  }),
              )
              .exactOptional(),
            Region: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Region from which the finding was generated.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
                  }),
              )
              .exactOptional(),
            FirstObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            LastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            CreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            UpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            SeverityProduct: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityNormalized: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "The label of a finding's severity." }),
              )
              .exactOptional(),
            Confidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
                  }),
              )
              .exactOptional(),
            Criticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
                  }),
              )
              .exactOptional(),
            Title: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's title." }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's description." }),
              )
              .exactOptional(),
            RecommendationText: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The recommendation of what to do about the issue described in a finding.',
                  }),
              )
              .exactOptional(),
            SourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A URL that links to a page about the current finding in the security-findings provider's solution.",
                  }),
              )
              .exactOptional(),
            ProductFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
                  }),
              )
              .exactOptional(),
            ProductName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            CompanyName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the findings provider (company) that owns the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            UserDefinedFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
                  }),
              )
              .exactOptional(),
            MalwareName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwarePath: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The filesystem path of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The state of the malware that was observed.' }),
              )
              .exactOptional(),
            NetworkDirection: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates the direction of network traffic associated with a finding.',
                  }),
              )
              .exactOptional(),
            NetworkProtocol: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The protocol of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourcePort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The source port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceMac: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source media access control (MAC) address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationPort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            ProcessName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the process.' }),
              )
              .exactOptional(),
            ProcessPath: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The path to the process executable.' }),
              )
              .exactOptional(),
            ProcessPid: z
              .intersection(
                NumberFilterListSchema,
                z.any().meta({ description: 'The process ID.' }),
              )
              .exactOptional(),
            ProcessParentPid: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
                  }),
              )
              .exactOptional(),
            ProcessLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ProcessTerminatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorValue: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The value of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorCategory: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The category of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorLastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A timestamp that identifies the last observation of a threat intelligence indicator.',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSource: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The source of the threat intelligence.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL for more details from the source of the threat intelligence.',
                  }),
              )
              .exactOptional(),
            ResourceType: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the type of the resource that details are provided for.',
                  }),
              )
              .exactOptional(),
            ResourceId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical identifier for the given resource type.' }),
              )
              .exactOptional(),
            ResourcePartition: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services partition name that the Region is assigned to.',
                  }),
              )
              .exactOptional(),
            ResourceRegion: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services external Region name where this resource is located.',
                  }),
              )
              .exactOptional(),
            ResourceTags: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The instance type of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Amazon Machine Image (AMI) ID of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV4Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv4 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV6Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv6 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceKeyName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The key name associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIamInstanceProfileArn: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The IAM profile ARN of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceVpcId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the VPC that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceSubnetId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the subnet that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The date and time the instance was launched.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical user ID of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The display name of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyUserName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyPrincipalName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the principal that is associated with an IAM access key.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The status of the IAM access key related to a finding.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyCreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The creation date/time of the IAM access key related to a finding.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamUserUserName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of an IAM user.' }),
              )
              .exactOptional(),
            ResourceContainerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the container related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The identifier of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ResourceDetailsOther: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The details of a resource that doesn't have a specific subfield for the resource type defined.",
                  }),
              )
              .exactOptional(),
            ComplianceStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
                  }),
              )
              .exactOptional(),
            VerificationState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The veracity of a finding.' }),
              )
              .exactOptional(),
            WorkflowState: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
                  }),
              )
              .exactOptional(),
            WorkflowStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            RecordState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The updated record state for the finding.' }),
              )
              .exactOptional(),
            RelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the solution that generated a related finding.',
                  }),
              )
              .exactOptional(),
            RelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The solution-generated identifier for a related finding.',
                  }),
              )
              .exactOptional(),
            NoteText: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The text of a note.' }),
              )
              .exactOptional(),
            NoteUpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The timestamp of when the note was updated.' }),
              )
              .exactOptional(),
            NoteUpdatedBy: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The principal that created a note.' }),
              )
              .exactOptional(),
            Keyword: z
              .intersection(
                KeywordFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'A keyword for a finding.The Keyword property is deprecated.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsConfidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsCriticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The finding identifier of a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the solution that generated a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The finding provider value for the severity label.' }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityOriginal: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: "The finding provider's original value for the severity." }),
              )
              .exactOptional(),
            FindingProviderFieldsTypes: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
                  }),
              )
              .exactOptional(),
            Sample: z
              .intersection(
                BooleanFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether or not sample findings are included in the filter results.',
                  }),
              )
              .exactOptional(),
            ComplianceSecurityControlId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
                  }),
              )
              .exactOptional(),
            ComplianceAssociatedStandardsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
          })
          .exactOptional(),
        GroupByAttribute: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description: 'The updated <code>GroupBy</code> attribute that defines this insight.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateInsightResponseSchema),
  postInvitationsDelete: oc
    .route({
      method: 'POST',
      path: '/invitations/delete',
      description:
        "<p>Deletes invitations received by the Amazon Web Services account to become a member account.</p> <p>A Security Hub administrator account can use this operation to delete invitations sent to one or more member accounts.</p> <p>This operation is only used to delete invitations that are sent to member accounts that aren't part of an organization. Organization accounts don't receive invitations.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'The list of member account IDs that received the invitations you want to delete.',
          }),
      }),
    )
    .output(DeleteInvitationsResponseSchema),
  postMembersDelete: oc
    .route({
      method: 'POST',
      path: '/members/delete',
      description:
        '<p>Deletes the specified member accounts from Security Hub.</p> <p>Can be used to delete member accounts that belong to an organization as well as member accounts that were invited manually.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountIds: z
          .array(NonEmptyStringSchema)
          .meta({ description: 'The list of account IDs for the member accounts to delete.' }),
      }),
    )
    .output(DeleteMembersResponseSchema),
  postActionTargetsGet: oc
    .route({
      method: 'POST',
      path: '/actionTargets/get',
      description: 'Returns a list of the custom action targets in Security Hub in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ActionTargetArns: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'A list of custom action target ARNs for the custom action targets to retrieve.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeActionTargetsResponseSchema),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      description:
        'Returns details about the Hub resource in your account, including the <code>HubArn</code> and the time when you enabled Security Hub.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        HubArn: z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
      }),
    )
    .output(DescribeHubResponseSchema),
  postAccounts: oc
    .route({
      method: 'POST',
      path: '/accounts',
      description:
        '<p>Enables Security Hub for your account in the current Region or the Region you specify in the request.</p> <p>When you enable Security Hub, you grant to Security Hub the permissions necessary to gather findings from other services that are integrated with Security Hub.</p> <p>When you use the <code>EnableSecurityHub</code> operation to enable Security Hub, you also automatically enable the following standards:</p> <ul> <li> <p>Center for Internet Security (CIS) Amazon Web Services Foundations Benchmark v1.2.0</p> </li> <li> <p>Amazon Web Services Foundational Security Best Practices</p> </li> </ul> <p>Other standards are not automatically enabled. </p> <p>To opt out of automatically enabled standards, set <code>EnableDefaultStandards</code> to <code>false</code>.</p> <p>After you enable Security Hub, to enable a standard, use the <code>BatchEnableStandards</code> operation. To disable a standard, use the <code>BatchDisableStandards</code> operation.</p> <p>To learn more, see the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-settingup.html">setup information</a> in the <i>Security Hub User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description: 'The tags to add to the hub resource when you enable Security Hub.',
          })
          .exactOptional(),
        EnableDefaultStandards: z
          .boolean()
          .meta({
            description:
              'Whether to enable the security standards that Security Hub has designated as automatically enabled. If you do not provide a value for <code>EnableDefaultStandards</code>, it is set to <code>true</code>. To not enable the automatically enabled standards, set <code>EnableDefaultStandards</code> to <code>false</code>.',
          })
          .exactOptional(),
        ControlFindingGenerator: z
          .enum(['STANDARD_CONTROL', 'SECURITY_CONTROL'])
          .meta({
            description:
              "<p>This field, used when enabling Security Hub, specifies whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>The value for this field in a member account matches the value in the administrator account. For accounts that aren't part of an organization, the default value of this field is <code>SECURITY_CONTROL</code> if you enabled Security Hub on or after February 23, 2023.</p>",
          })
          .exactOptional(),
      }),
    )
    .output(EnableSecurityHubResponseSchema),
  deleteAccounts: oc
    .route({
      method: 'DELETE',
      path: '/accounts',
      description:
        "<p>Disables Security Hub in your account only in the current Region. To disable Security Hub in all Regions, you must submit one request per Region where you have enabled Security Hub.</p> <p>When you disable Security Hub for an administrator account, it doesn't disable Security Hub for any associated member accounts.</p> <p>When you disable Security Hub, your existing findings and insights and any Security Hub configuration settings are deleted after 90 days and cannot be recovered. Any standards that were enabled are disabled, and your administrator and member account associations are removed.</p> <p>If you want to save your existing findings, you must export them before you disable Security Hub.</p>",
      successDescription: 'Success',
    })
    .output(DisableSecurityHubResponseSchema),
  patchAccounts: oc
    .route({
      method: 'PATCH',
      path: '/accounts',
      description: 'Updates configuration options for Security Hub.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AutoEnableControls: z
          .boolean()
          .meta({
            description:
              '<p>Whether to automatically enable new controls when they are added to standards that are enabled.</p> <p>By default, this is set to <code>true</code>, and new controls are enabled automatically. To not automatically enable new controls, set this to <code>false</code>. </p>',
          })
          .exactOptional(),
        ControlFindingGenerator: z
          .enum(['STANDARD_CONTROL', 'SECURITY_CONTROL'])
          .meta({
            description:
              '<p>Updates whether the calling account has consolidated control findings turned on. If the value for this field is set to <code>SECURITY_CONTROL</code>, Security Hub generates a single finding for a control check even when the check applies to multiple enabled standards.</p> <p>If the value for this field is set to <code>STANDARD_CONTROL</code>, Security Hub generates separate findings for a control check when the check applies to multiple enabled standards.</p> <p>For accounts that are part of an organization, this value can only be updated in the administrator account.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSecurityHubConfigurationResponseSchema),
  getOrganizationConfiguration: oc
    .route({
      method: 'GET',
      path: '/organization/configuration',
      description:
        'Returns information about the Organizations configuration for Security Hub. Can only be called from a Security Hub administrator account.',
      successDescription: 'Success',
    })
    .output(DescribeOrganizationConfigurationResponseSchema),
  postOrganizationConfiguration: oc
    .route({
      method: 'POST',
      path: '/organization/configuration',
      description:
        'Used to update the configuration related to Organizations. Can only be called from a Security Hub administrator account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AutoEnable: z
          .boolean()
          .meta({
            description:
              '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>By default, this is <code>false</code>, and new accounts are not added automatically.</p> <p>To automatically enable Security Hub for new accounts, set this to <code>true</code>.</p>',
          }),
        AutoEnableStandards: z
          .enum(['NONE', 'DEFAULT'])
          .meta({
            description:
              '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>By default, this parameter is equal to <code>DEFAULT</code>, and new member accounts are automatically enabled with default Security Hub standards.</p> <p>To opt out of enabling default standards for new member accounts, set this parameter equal to <code>NONE</code>.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateOrganizationConfigurationResponseSchema),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      description:
        '<p>Returns information about product integrations in Security Hub.</p> <p>You can optionally provide an integration ARN. If you provide an integration ARN, then the results only include that integration.</p> <p>If you do not provide an integration ARN, then the results include all of the available product integrations. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        ProductArn: z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
      }),
    )
    .output(DescribeProductsResponseSchema),
  getStandards: oc
    .route({
      method: 'GET',
      path: '/standards',
      description:
        '<p>Returns a list of the available standards in Security Hub.</p> <p>For each standard, the results include the standard ARN, the name, and a description. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeStandardsResponseSchema),
  getStandardsControlsStandardsSubscriptionArn: oc
    .route({
      method: 'GET',
      path: '/standards/controls/{StandardsSubscriptionArn}',
      description:
        '<p>Returns a list of security standards controls.</p> <p>For each control, the results include information about whether it is currently enabled, the severity, and a link to remediation information.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        StandardsSubscriptionArn: z.string().regex(/.*\S.*/),
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeStandardsControlsResponseSchema),
  deleteProductSubscriptionsProductSubscriptionArn: oc
    .route({
      method: 'DELETE',
      path: '/productSubscriptions/{ProductSubscriptionArn}',
      description:
        'Disables the integration of the specified product with Security Hub. After the integration is disabled, findings from that product are no longer sent to Security Hub.',
      successDescription: 'Success',
    })
    .input(z.object({ ProductSubscriptionArn: z.string().regex(/.*\S.*/) }))
    .output(DisableImportFindingsForProductResponseSchema),
  postOrganizationAdminDisable: oc
    .route({
      method: 'POST',
      path: '/organization/admin/disable',
      description:
        'Disables a Security Hub administrator account. Can only be called by the organization management account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AdminAccountId: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The Amazon Web Services account identifier of the Security Hub administrator account.',
          }),
      }),
    )
    .output(DisableOrganizationAdminAccountResponseSchema),
  postAdministratorDisassociate: oc
    .route({
      method: 'POST',
      path: '/administrator/disassociate',
      description:
        '<p>Disassociates the current Security Hub member account from the associated administrator account.</p> <p>This operation is only used by accounts that are not part of an organization. For organization accounts, only the administrator account can disassociate a member account.</p>',
      successDescription: 'Success',
    })
    .output(DisassociateFromAdministratorAccountResponseSchema),
  postMasterDisassociate: oc
    .route({
      method: 'POST',
      path: '/master/disassociate',
      description:
        '<p>This method is deprecated. Instead, use <code>DisassociateFromAdministratorAccount</code>.</p> <p>The Security Hub console continues to use <code>DisassociateFromMasterAccount</code>. It will eventually change to use <code>DisassociateFromAdministratorAccount</code>. Any IAM policies that specifically control access to this function must continue to use <code>DisassociateFromMasterAccount</code>. You should also add <code>DisassociateFromAdministratorAccount</code> to your policies to ensure that the correct permissions are in place after the console begins to use <code>DisassociateFromAdministratorAccount</code>.</p> <p>Disassociates the current Security Hub member account from the associated administrator account.</p> <p>This operation is only used by accounts that are not part of an organization. For organization accounts, only the administrator account can disassociate a member account.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .output(DisassociateFromMasterAccountResponseSchema),
  postMembersDisassociate: oc
    .route({
      method: 'POST',
      path: '/members/disassociate',
      description:
        '<p>Disassociates the specified member accounts from the associated administrator account.</p> <p>Can be used to disassociate both accounts that are managed using Organizations and accounts that were invited manually.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'The account IDs of the member accounts to disassociate from the administrator account.',
          }),
      }),
    )
    .output(DisassociateMembersResponseSchema),
  getProductSubscriptions: oc
    .route({
      method: 'GET',
      path: '/productSubscriptions',
      description:
        'Lists all findings-generating solutions (products) that you are subscribed to receive findings from in Security Hub.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(ListEnabledProductsForImportResponseSchema),
  postProductSubscriptions: oc
    .route({
      method: 'POST',
      path: '/productSubscriptions',
      description:
        '<p>Enables the integration of a partner product with Security Hub. Integrated products send findings to Security Hub.</p> <p>When you enable a product integration, a permissions policy that grants permission for the product to send findings to Security Hub is applied.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ProductArn: z
          .string()
          .regex(/.*\S.*/)
          .meta({ description: 'The ARN of the product to enable the integration for.' }),
      }),
    )
    .output(EnableImportFindingsForProductResponseSchema),
  postOrganizationAdminEnable: oc
    .route({
      method: 'POST',
      path: '/organization/admin/enable',
      description:
        'Designates the Security Hub administrator account for an organization. Can only be called by the organization management account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AdminAccountId: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The Amazon Web Services account identifier of the account to designate as the Security Hub administrator account.',
          }),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema),
  postStandardsGet: oc
    .route({
      method: 'POST',
      path: '/standards/get',
      description: 'Returns a list of the standards that are currently enabled.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StandardsSubscriptionArns: z
          .array(NonEmptyStringSchema)
          .min(1)
          .max(25)
          .meta({
            description:
              'The list of the standards subscription ARNs for the standards to retrieve.',
          })
          .exactOptional(),
      }),
    )
    .output(GetEnabledStandardsResponseSchema),
  getFindingAggregatorGetFindingAggregatorArn: oc
    .route({
      method: 'GET',
      path: '/findingAggregator/get/{FindingAggregatorArn}',
      description: 'Returns the current finding aggregation configuration.',
      successDescription: 'Success',
    })
    .input(z.object({ FindingAggregatorArn: z.string().regex(/.*\S.*/) }))
    .output(GetFindingAggregatorResponseSchema),
  postFindings: oc
    .route({
      method: 'POST',
      path: '/findings',
      description:
        '<p>Returns a list of findings that match the specified criteria.</p> <p>If finding aggregation is enabled, then when you call <code>GetFindings</code> from the aggregation Region, the results include all of the matching findings from both the aggregation Region and the linked Regions.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .object({
            ProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
                  }),
              )
              .exactOptional(),
            AwsAccountId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID that a finding is generated in.',
                  }),
              )
              .exactOptional(),
            Id: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The security findings provider-specific identifier for a finding.',
                  }),
              )
              .exactOptional(),
            GeneratorId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
                  }),
              )
              .exactOptional(),
            Region: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Region from which the finding was generated.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
                  }),
              )
              .exactOptional(),
            FirstObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            LastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            CreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            UpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            SeverityProduct: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityNormalized: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "The label of a finding's severity." }),
              )
              .exactOptional(),
            Confidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
                  }),
              )
              .exactOptional(),
            Criticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
                  }),
              )
              .exactOptional(),
            Title: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's title." }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's description." }),
              )
              .exactOptional(),
            RecommendationText: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The recommendation of what to do about the issue described in a finding.',
                  }),
              )
              .exactOptional(),
            SourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A URL that links to a page about the current finding in the security-findings provider's solution.",
                  }),
              )
              .exactOptional(),
            ProductFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
                  }),
              )
              .exactOptional(),
            ProductName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            CompanyName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the findings provider (company) that owns the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            UserDefinedFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
                  }),
              )
              .exactOptional(),
            MalwareName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwarePath: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The filesystem path of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The state of the malware that was observed.' }),
              )
              .exactOptional(),
            NetworkDirection: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates the direction of network traffic associated with a finding.',
                  }),
              )
              .exactOptional(),
            NetworkProtocol: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The protocol of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourcePort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The source port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceMac: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source media access control (MAC) address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationPort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            ProcessName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the process.' }),
              )
              .exactOptional(),
            ProcessPath: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The path to the process executable.' }),
              )
              .exactOptional(),
            ProcessPid: z
              .intersection(
                NumberFilterListSchema,
                z.any().meta({ description: 'The process ID.' }),
              )
              .exactOptional(),
            ProcessParentPid: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
                  }),
              )
              .exactOptional(),
            ProcessLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ProcessTerminatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorValue: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The value of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorCategory: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The category of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorLastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A timestamp that identifies the last observation of a threat intelligence indicator.',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSource: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The source of the threat intelligence.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL for more details from the source of the threat intelligence.',
                  }),
              )
              .exactOptional(),
            ResourceType: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the type of the resource that details are provided for.',
                  }),
              )
              .exactOptional(),
            ResourceId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical identifier for the given resource type.' }),
              )
              .exactOptional(),
            ResourcePartition: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services partition name that the Region is assigned to.',
                  }),
              )
              .exactOptional(),
            ResourceRegion: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services external Region name where this resource is located.',
                  }),
              )
              .exactOptional(),
            ResourceTags: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The instance type of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Amazon Machine Image (AMI) ID of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV4Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv4 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV6Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv6 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceKeyName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The key name associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIamInstanceProfileArn: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The IAM profile ARN of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceVpcId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the VPC that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceSubnetId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the subnet that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The date and time the instance was launched.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical user ID of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The display name of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyUserName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyPrincipalName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the principal that is associated with an IAM access key.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The status of the IAM access key related to a finding.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyCreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The creation date/time of the IAM access key related to a finding.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamUserUserName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of an IAM user.' }),
              )
              .exactOptional(),
            ResourceContainerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the container related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The identifier of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ResourceDetailsOther: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The details of a resource that doesn't have a specific subfield for the resource type defined.",
                  }),
              )
              .exactOptional(),
            ComplianceStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
                  }),
              )
              .exactOptional(),
            VerificationState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The veracity of a finding.' }),
              )
              .exactOptional(),
            WorkflowState: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
                  }),
              )
              .exactOptional(),
            WorkflowStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            RecordState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The updated record state for the finding.' }),
              )
              .exactOptional(),
            RelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the solution that generated a related finding.',
                  }),
              )
              .exactOptional(),
            RelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The solution-generated identifier for a related finding.',
                  }),
              )
              .exactOptional(),
            NoteText: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The text of a note.' }),
              )
              .exactOptional(),
            NoteUpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The timestamp of when the note was updated.' }),
              )
              .exactOptional(),
            NoteUpdatedBy: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The principal that created a note.' }),
              )
              .exactOptional(),
            Keyword: z
              .intersection(
                KeywordFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'A keyword for a finding.The Keyword property is deprecated.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsConfidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsCriticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The finding identifier of a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the solution that generated a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The finding provider value for the severity label.' }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityOriginal: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: "The finding provider's original value for the severity." }),
              )
              .exactOptional(),
            FindingProviderFieldsTypes: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
                  }),
              )
              .exactOptional(),
            Sample: z
              .intersection(
                BooleanFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether or not sample findings are included in the filter results.',
                  }),
              )
              .exactOptional(),
            ComplianceSecurityControlId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
                  }),
              )
              .exactOptional(),
            ComplianceAssociatedStandardsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
          })
          .exactOptional(),
        SortCriteria: z
          .array(SortCriterionSchema)
          .meta({
            description: 'The finding attributes used to sort the list of returned findings.',
          })
          .exactOptional(),
      }),
    )
    .output(GetFindingsResponseSchema),
  patchFindings: oc
    .route({
      method: 'PATCH',
      path: '/findings',
      description:
        '<p> <code>UpdateFindings</code> is deprecated. Instead of <code>UpdateFindings</code>, use <code>BatchUpdateFindings</code>.</p> <p>Updates the <code>Note</code> and <code>RecordState</code> of the Security Hub-aggregated findings that the filter attributes specify. Any member account that can view the finding also sees the update to the finding.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Filters: z
          .object({
            ProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The ARN generated by Security Hub that uniquely identifies a third-party company (security findings provider) after this provider's product (solution that generates findings) is registered with Security Hub.",
                  }),
              )
              .exactOptional(),
            AwsAccountId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services account ID that a finding is generated in.',
                  }),
              )
              .exactOptional(),
            Id: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The security findings provider-specific identifier for a finding.',
                  }),
              )
              .exactOptional(),
            GeneratorId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The identifier for the solution-specific component (a discrete unit of logic) that generated a finding. In various security-findings providers' solutions, this generator can be called a rule, a check, a detector, a plugin, etc.",
                  }),
              )
              .exactOptional(),
            Region: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Region from which the finding was generated.' }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A finding type in the format of <code>namespace/category/classifier</code> that classifies a finding.',
                  }),
              )
              .exactOptional(),
            FirstObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider first observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            LastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider most recently observed the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            CreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider captured the potential security issue that a finding captured.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            UpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>An ISO8601-formatted timestamp that indicates when the security-findings provider last updated the finding record. </p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            SeverityProduct: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The native severity as defined by the security-findings provider's solution that generated the finding.This filter is deprecated. Instead, use FindingProviderSeverityOriginal.",
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityNormalized: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The normalized severity of a finding.This filter is deprecated. Instead, use SeverityLabel or FindingProviderFieldsSeverityLabel.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            SeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "The label of a finding's severity." }),
              )
              .exactOptional(),
            Confidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A finding's confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>",
                  }),
              )
              .exactOptional(),
            Criticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The level of importance assigned to the resources associated with the finding.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources.</p>',
                  }),
              )
              .exactOptional(),
            Title: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's title." }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: "A finding's description." }),
              )
              .exactOptional(),
            RecommendationText: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The recommendation of what to do about the issue described in a finding.',
                  }),
              )
              .exactOptional(),
            SourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A URL that links to a page about the current finding in the security-findings provider's solution.",
                  }),
              )
              .exactOptional(),
            ProductFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A data type where security-findings providers can include additional solution-specific details that aren't part of the defined <code>AwsSecurityFinding</code> format.",
                  }),
              )
              .exactOptional(),
            ProductName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            CompanyName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the findings provider (company) that owns the solution (product) that generates findings.',
                  }),
              )
              .exactOptional(),
            UserDefinedFields: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of name/value string pairs associated with the finding. These are custom, user-defined fields added to a finding. ',
                  }),
              )
              .exactOptional(),
            MalwareName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwarePath: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The filesystem path of the malware that was observed.' }),
              )
              .exactOptional(),
            MalwareState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The state of the malware that was observed.' }),
              )
              .exactOptional(),
            NetworkDirection: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates the direction of network traffic associated with a finding.',
                  }),
              )
              .exactOptional(),
            NetworkProtocol: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The protocol of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourcePort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The source port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkSourceMac: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The source media access control (MAC) address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV4: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv4 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationIpV6: z
              .intersection(
                IpFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination IPv6 address of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationPort: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination port of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            NetworkDestinationDomain: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The destination domain of network-related information about a finding.',
                  }),
              )
              .exactOptional(),
            ProcessName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the process.' }),
              )
              .exactOptional(),
            ProcessPath: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The path to the process executable.' }),
              )
              .exactOptional(),
            ProcessPid: z
              .intersection(
                NumberFilterListSchema,
                z.any().meta({ description: 'The process ID.' }),
              )
              .exactOptional(),
            ProcessParentPid: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The parent process ID. This field accepts positive integers between <code>O</code> and <code>2147483647</code>.',
                  }),
              )
              .exactOptional(),
            ProcessLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was launched.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ProcessTerminatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the process was terminated.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The type of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorValue: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The value of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorCategory: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The category of a threat intelligence indicator.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorLastObservedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A timestamp that identifies the last observation of a threat intelligence indicator.',
                  }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSource: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The source of the threat intelligence.' }),
              )
              .exactOptional(),
            ThreatIntelIndicatorSourceUrl: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL for more details from the source of the threat intelligence.',
                  }),
              )
              .exactOptional(),
            ResourceType: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the type of the resource that details are provided for.',
                  }),
              )
              .exactOptional(),
            ResourceId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical identifier for the given resource type.' }),
              )
              .exactOptional(),
            ResourcePartition: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services partition name that the Region is assigned to.',
                  }),
              )
              .exactOptional(),
            ResourceRegion: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The canonical Amazon Web Services external Region name where this resource is located.',
                  }),
              )
              .exactOptional(),
            ResourceTags: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of Amazon Web Services tags associated with a resource at the time the finding was processed.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceType: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The instance type of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The Amazon Machine Image (AMI) ID of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV4Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv4 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIpV6Addresses: z
              .intersection(
                IpFilterListSchema,
                z.any().meta({ description: 'The IPv6 addresses associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceKeyName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The key name associated with the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceIamInstanceProfileArn: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The IAM profile ARN of the instance.' }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceVpcId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the VPC that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceSubnetId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The identifier of the subnet that the instance was launched in.',
                  }),
              )
              .exactOptional(),
            ResourceAwsEc2InstanceLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The date and time the instance was launched.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The canonical user ID of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsS3BucketOwnerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The display name of the owner of the S3 bucket.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyUserName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user associated with the IAM access key related to a finding.This filter is deprecated. Instead, use ResourceAwsIamAccessKeyPrincipalName.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyPrincipalName: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the principal that is associated with an IAM access key.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: 'The status of the IAM access key related to a finding.' }),
              )
              .exactOptional(),
            ResourceAwsIamAccessKeyCreatedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The creation date/time of the IAM access key related to a finding.',
                  }),
              )
              .exactOptional(),
            ResourceAwsIamUserUserName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of an IAM user.' }),
              )
              .exactOptional(),
            ResourceContainerName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the container related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageId: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The identifier of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerImageName: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The name of the image related to a finding.' }),
              )
              .exactOptional(),
            ResourceContainerLaunchedAt: z
              .intersection(
                DateFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A timestamp that identifies when the container was started.</p> <p>A correctly formatted example is <code>2020-05-21T20:16:34.724Z</code>. The value cannot contain spaces, and date and time should be separated by <code>T</code>. For more information, see <a href="https://www.rfc-editor.org/rfc/rfc3339#section-5.6">RFC 3339 section 5.6, Internet Date/Time Format</a>.</p>',
                  }),
              )
              .exactOptional(),
            ResourceDetailsOther: z
              .intersection(
                MapFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The details of a resource that doesn't have a specific subfield for the resource type defined.",
                  }),
              )
              .exactOptional(),
            ComplianceStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Exclusive to findings that are generated as the result of a check run against a specific rule in a supported standard, such as CIS Amazon Web Services Foundations. Contains security standard-related finding details.',
                  }),
              )
              .exactOptional(),
            VerificationState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The veracity of a finding.' }),
              )
              .exactOptional(),
            WorkflowState: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The workflow state of a finding.</p> <p>Note that this field is deprecated. To search for a finding based on its workflow status, use <code>WorkflowStatus</code>.</p>',
                  }),
              )
              .exactOptional(),
            WorkflowStatus: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The status of the investigation into a finding. Allowed values are the following.</p> <ul> <li> <p> <code>NEW</code> - The initial state of a finding, before it is reviewed.</p> <p>Security Hub also resets the workflow status from <code>NOTIFIED</code> or <code>RESOLVED</code> to <code>NEW</code> in the following cases:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to either <code>WARNING</code>, <code>FAILED</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>NOTIFIED</code> - Indicates that the resource owner has been notified about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.</p> <p>If one of the following occurs, the workflow status is changed automatically from <code>NOTIFIED</code> to <code>NEW</code>:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> </li> <li> <p> <code>SUPPRESSED</code> - Indicates that you reviewed the finding and do not believe that any action is needed.</p> <p>The workflow status of a <code>SUPPRESSED</code> finding does not change if <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>RESOLVED</code> - The finding was reviewed and remediated and is now considered resolved. </p> <p>The finding remains <code>RESOLVED</code> unless one of the following occurs:</p> <ul> <li> <p> <code>RecordState</code> changes from <code>ARCHIVED</code> to <code>ACTIVE</code>.</p> </li> <li> <p> <code>Compliance.Status</code> changes from <code>PASSED</code> to <code>FAILED</code>, <code>WARNING</code>, or <code>NOT_AVAILABLE</code>.</p> </li> </ul> <p>In those cases, the workflow status is automatically reset to <code>NEW</code>.</p> <p>For findings from controls, if <code>Compliance.Status</code> is <code>PASSED</code>, then Security Hub automatically sets the workflow status to <code>RESOLVED</code>.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            RecordState: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The updated record state for the finding.' }),
              )
              .exactOptional(),
            RelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the solution that generated a related finding.',
                  }),
              )
              .exactOptional(),
            RelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'The solution-generated identifier for a related finding.',
                  }),
              )
              .exactOptional(),
            NoteText: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The text of a note.' }),
              )
              .exactOptional(),
            NoteUpdatedAt: z
              .intersection(
                DateFilterListSchema,
                z.any().meta({ description: 'The timestamp of when the note was updated.' }),
              )
              .exactOptional(),
            NoteUpdatedBy: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The principal that created a note.' }),
              )
              .exactOptional(),
            Keyword: z
              .intersection(
                KeywordFilterListSchema,
                z
                  .any()
                  .meta({
                    description: 'A keyword for a finding.The Keyword property is deprecated.',
                    deprecated: true,
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsConfidence: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the finding confidence. Confidence is defined as the likelihood that a finding accurately identifies the behavior or issue that it was intended to identify.</p> <p>Confidence is scored on a 0-100 basis using a ratio scale, where 0 means zero percent confidence and 100 means 100 percent confidence.</p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsCriticality: z
              .intersection(
                NumberFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The finding provider value for the level of importance assigned to the resources associated with the findings.</p> <p>A score of 0 means that the underlying resources have no criticality, and a score of 100 is reserved for the most critical resources. </p>',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The finding identifier of a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsRelatedFindingsProductArn: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the solution that generated a related finding that is identified by the finding provider.',
                  }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityLabel: z
              .intersection(
                StringFilterListSchema,
                z.any().meta({ description: 'The finding provider value for the severity label.' }),
              )
              .exactOptional(),
            FindingProviderFieldsSeverityOriginal: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({ description: "The finding provider's original value for the severity." }),
              )
              .exactOptional(),
            FindingProviderFieldsTypes: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more finding types that the finding provider assigned to the finding. Uses the format of <code>namespace/category/classifier</code> that classify a finding.</p> <p>Valid namespace values are: Software and Configuration Checks | TTPs | Effects | Unusual Behaviors | Sensitive Data Identifications</p>',
                  }),
              )
              .exactOptional(),
            Sample: z
              .intersection(
                BooleanFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether or not sample findings are included in the filter results.',
                  }),
              )
              .exactOptional(),
            ComplianceSecurityControlId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a control across standards. Values for this field typically consist of an Amazon Web Service and a number, such as APIGateway.5. ',
                  }),
              )
              .exactOptional(),
            ComplianceAssociatedStandardsId: z
              .intersection(
                StringFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the <a href="https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html">DescribeStandards</a> API response. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>A collection of attributes that are applied to all active Security Hub-aggregated findings and that result in a subset of findings that are included in this insight.</p> <p>You can filter by up to 10 finding attributes. For each attribute, you can provide up to 20 filter values.</p>',
          }),
        Note: z
          .object({
            Text: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'The updated note text.' }),
              )
              .exactOptional(),
            UpdatedBy: z
              .intersection(
                NonEmptyStringSchema,
                z.any().meta({ description: 'The principal that updated the note.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The updated note.' })
          .exactOptional(),
        RecordState: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({ description: 'The updated record state for the finding.' })
          .exactOptional(),
      }),
    )
    .output(UpdateFindingsResponseSchema),
  getInsightsResultsInsightArn: oc
    .route({
      method: 'GET',
      path: '/insights/results/{InsightArn}',
      description: 'Lists the results of the Security Hub insight specified by the insight ARN.',
      successDescription: 'Success',
    })
    .input(z.object({ InsightArn: z.string().regex(/.*\S.*/) }))
    .output(GetInsightResultsResponseSchema),
  postInsightsGet: oc
    .route({
      method: 'POST',
      path: '/insights/get',
      description: 'Lists and describes insights for the specified insight ARNs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InsightArns: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'The ARNs of the insights to describe. If you do not provide any insight ARNs, then <code>GetInsights</code> returns all of your custom insights. It does not return any managed insights.',
          })
          .exactOptional(),
      }),
    )
    .output(GetInsightsResponseSchema),
  getInvitationsCount: oc
    .route({
      method: 'GET',
      path: '/invitations/count',
      description:
        'Returns the count of all Security Hub membership invitations that were sent to the current member account, not including the currently accepted invitation. ',
      successDescription: 'Success',
    })
    .output(GetInvitationsCountResponseSchema),
  postMembersGet: oc
    .route({
      method: 'POST',
      path: '/members/get',
      description:
        '<p>Returns the details for the Security Hub member accounts for the specified account IDs.</p> <p>An administrator account can be either the delegated Security Hub administrator account for an organization or an administrator account that enabled Security Hub manually.</p> <p>The results include both member accounts that are managed using Organizations and accounts that were invited manually.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'The list of account IDs for the Security Hub member accounts to return the details for. ',
          }),
      }),
    )
    .output(GetMembersResponseSchema),
  postMembersInvite: oc
    .route({
      method: 'POST',
      path: '/members/invite',
      description:
        '<p>Invites other Amazon Web Services accounts to become member accounts for the Security Hub administrator account that the invitation is sent from.</p> <p>This operation is only used to invite accounts that do not belong to an organization. Organization accounts do not receive invitations.</p> <p>Before you can use this action to invite a member, you must first use the <code>CreateMembers</code> action to create the member account in Security Hub.</p> <p>When the account owner enables Security Hub and accepts the invitation to become a member account, the administrator account can view the findings generated from the member account.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              'The list of account IDs of the Amazon Web Services accounts to invite to Security Hub as members. ',
          }),
      }),
    )
    .output(InviteMembersResponseSchema),
  getFindingAggregatorList: oc
    .route({
      method: 'GET',
      path: '/findingAggregator/list',
      description:
        'If finding aggregation is enabled, then <code>ListFindingAggregators</code> returns the ARN of the finding aggregator. You can run this operation from any Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(ListFindingAggregatorsResponseSchema),
  getInvitations: oc
    .route({
      method: 'GET',
      path: '/invitations',
      description:
        '<p>Lists all Security Hub membership invitations that were sent to the current Amazon Web Services account.</p> <p>This operation is only used by accounts that are managed by invitation. Accounts that are managed using the integration with Organizations do not receive invitations.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInvitationsResponseSchema),
  getOrganizationAdmin: oc
    .route({
      method: 'GET',
      path: '/organization/admin',
      description:
        'Lists the Security Hub administrator accounts. Can only be called by the organization management account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListOrganizationAdminAccountsResponseSchema),
  getSecurityControlsDefinitions: oc
    .route({
      method: 'GET',
      path: '/securityControls/definitions',
      description: ' Lists all of the security controls that apply to a specified standard. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        StandardsArn: z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(ListSecurityControlDefinitionsResponseSchema),
  getAssociationsSecurityControlId: oc
    .route({
      method: 'GET',
      path: '/associations#SecurityControlId',
      description:
        ' Specifies whether a control is currently enabled or disabled in each enabled standard in the calling account. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SecurityControlId: z.string().regex(/.*\S.*/),
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(ListStandardsControlAssociationsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description: 'Returns a list of tags associated with a resource.',
      successDescription: 'Success',
    })
    .input(z.object({ ResourceArn: z.string().regex(/^arn:aws:securityhub:.*/) }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description: 'Adds one or more tags to a resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z.string().regex(/^arn:aws:securityhub:.*/),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags to add to the resource. You can add up to 50 tags at a time. The tag keys can be no longer than 128 characters. The tag values can be no longer than 256 characters.',
          }),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'Removes one or more tags from a resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z.string().regex(/^arn:aws:securityhub:.*/),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  patchFindingAggregatorUpdate: oc
    .route({
      method: 'PATCH',
      path: '/findingAggregator/update',
      description:
        '<p>Updates the finding aggregation configuration. Used to update the Region linking mode and the list of included or excluded Regions. You cannot use <code>UpdateFindingAggregator</code> to change the aggregation Region.</p> <p>You must run <code>UpdateFindingAggregator</code> from the current aggregation Region. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        FindingAggregatorArn: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'The ARN of the finding aggregator. To obtain the ARN, use <code>ListFindingAggregators</code>.',
          }),
        RegionLinkingMode: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              '<p>Indicates whether to aggregate findings from all of the available Regions in the current partition. Also determines whether to automatically aggregate findings from new Regions as Security Hub supports them and you opt into them.</p> <p>The selected option also determines how to use the Regions provided in the Regions list.</p> <p>The options are as follows:</p> <ul> <li> <p> <code>ALL_REGIONS</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>ALL_REGIONS_EXCEPT_SPECIFIED</code> - Indicates to aggregate findings from all of the Regions where Security Hub is enabled, except for the Regions listed in the <code>Regions</code> parameter. When you choose this option, Security Hub also automatically aggregates findings from new Regions as Security Hub supports them and you opt into them. </p> </li> <li> <p> <code>SPECIFIED_REGIONS</code> - Indicates to aggregate findings only from the Regions listed in the <code>Regions</code> parameter. Security Hub does not automatically aggregate findings from new Regions. </p> </li> </ul>',
          }),
        Regions: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              '<p>If <code>RegionLinkingMode</code> is <code>ALL_REGIONS_EXCEPT_SPECIFIED</code>, then this is a space-separated list of Regions that do not aggregate findings to the aggregation Region.</p> <p>If <code>RegionLinkingMode</code> is <code>SPECIFIED_REGIONS</code>, then this is a space-separated list of Regions that do aggregate findings to the aggregation Region.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateFindingAggregatorResponseSchema),
  patchStandardsControlStandardsControlArn: oc
    .route({
      method: 'PATCH',
      path: '/standards/control/{StandardsControlArn}',
      description:
        'Used to control whether an individual security standard control is enabled or disabled.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        StandardsControlArn: z.string().regex(/.*\S.*/),
        ControlStatus: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({ description: 'The updated status of the security standard control.' })
          .exactOptional(),
        DisabledReason: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateStandardsControlResponseSchema),
}
