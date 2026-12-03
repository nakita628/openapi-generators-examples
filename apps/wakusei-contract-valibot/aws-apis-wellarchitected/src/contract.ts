import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ApplicationArnSchema,
  AwsAccountIdSchema,
  AwsRegionSchema,
  ChoiceIdSchema,
  ChoiceUpdateSchema,
  CreateLensShareOutputSchema,
  CreateLensVersionOutputSchema,
  CreateMilestoneOutputSchema,
  CreateWorkloadOutputSchema,
  CreateWorkloadShareOutputSchema,
  ExportLensOutputSchema,
  GetAnswerOutputSchema,
  GetConsolidatedReportOutputSchema,
  GetLensOutputSchema,
  GetLensReviewOutputSchema,
  GetLensReviewReportOutputSchema,
  GetLensVersionDifferenceOutputSchema,
  GetMilestoneOutputSchema,
  GetWorkloadOutputSchema,
  ImportLensOutputSchema,
  LensAliasSchema,
  ListAnswersOutputSchema,
  ListCheckDetailsOutputSchema,
  ListCheckSummariesOutputSchema,
  ListLensReviewImprovementsOutputSchema,
  ListLensReviewsOutputSchema,
  ListLensSharesOutputSchema,
  ListLensesOutputSchema,
  ListMilestonesOutputSchema,
  ListNotificationsOutputSchema,
  ListShareInvitationsOutputSchema,
  ListTagsForResourceOutputSchema,
  ListWorkloadSharesOutputSchema,
  ListWorkloadsOutputSchema,
  NotesSchema,
  PillarIdSchema,
  TagKeySchema,
  TagResourceOutputSchema,
  TagValueSchema,
  TrustedAdvisorIntegrationStatusSchema,
  UntagResourceOutputSchema,
  UpdateAnswerOutputSchema,
  UpdateLensReviewOutputSchema,
  UpdateShareInvitationOutputSchema,
  UpdateWorkloadOutputSchema,
  UpdateWorkloadShareOutputSchema,
  WorkloadNonAwsRegionSchema,
} from './components'

export const contract = {
  patchWorkloadsWorkloadIdAssociateLenses: oc
    .route({
      method: 'PATCH',
      path: '/workloads/{WorkloadId}/associateLenses',
      description:
        '<p>Associate a lens to a workload.</p> <p>Up to 10 lenses can be associated with a workload in a single API operation. A maximum of 20 lenses can be associated with a workload.</p> <note> <p> <b>Disclaimer</b> </p> <p>By accessing and/or applying custom lenses created by another Amazon Web Services user or account, you acknowledge that custom lenses created by other users and shared with you are Third Party Content as defined in the Amazon Web Services Customer Agreement. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAliases: v.pipe(
          v.pipe(v.array(LensAliasSchema), v.minLength(1)),
          v.description(
            '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
      }),
    ),
  getLensesLensAliasShares: oc
    .route({
      method: 'GET',
      path: '/lenses/{LensAlias}/shares',
      description: 'List the lens shares associated with the lens.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        SharedWithPrefix: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(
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
        Status: v.optional(
          v.pipe(
            v.picklist([
              'ACCEPTED',
              'REJECTED',
              'PENDING',
              'REVOKED',
              'EXPIRED',
              'ASSOCIATING',
              'ASSOCIATED',
              'FAILED',
            ]),
            v.description('The status of a workload share.'),
          ),
        ),
      }),
    )
    .output(ListLensSharesOutputSchema),
  postLensesLensAliasShares: oc
    .route({
      method: 'POST',
      path: '/lenses/{LensAlias}/shares',
      description:
        '<p>Create a lens share.</p> <p>The owner of a lens can share it with other Amazon Web Services accounts, users, an organization, and organizational units (OUs) in the same Amazon Web Services Region. Lenses provided by Amazon Web Services (Amazon Web Services Official Content) cannot be shared.</p> <p> Shared access to a lens is not removed until the lens invitation is deleted.</p> <p>If you share a lens with an organization or OU, all accounts in the organization or OU are granted access to the lens.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-sharing.html">Sharing a custom lens</a> in the <i>Well-Architected Tool User Guide</i>.</p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        SharedWith: v.pipe(
          v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    )
    .output(CreateLensShareOutputSchema),
  postLensesLensAliasVersions: oc
    .route({
      method: 'POST',
      path: '/lenses/{LensAlias}/versions',
      description:
        '<p>Create a new lens version.</p> <p>A lens can have up to 100 versions.</p> <p>Use this operation to publish a new lens version after you have imported a lens. The <code>LensAlias</code> is used to identify the lens to be published. The owner of a lens can share the lens with other Amazon Web Services accounts and users in the same Amazon Web Services Region. Only the owner of a lens can delete it. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        LensVersion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The version of the lens being created.'),
        ),
        IsMajorVersion: v.optional(
          v.pipe(v.boolean(), v.description('Set to true if this new major lens version.')),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    )
    .output(CreateLensVersionOutputSchema),
  postWorkloadsWorkloadIdMilestones: oc
    .route({
      method: 'POST',
      path: '/workloads/{WorkloadId}/milestones',
      description: 'Create a milestone for an existing workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        MilestoneName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
          v.description(
            '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    )
    .output(CreateMilestoneOutputSchema),
  postWorkloads: oc
    .route({
      method: 'POST',
      path: '/workloads',
      description:
        '<p>Create a new workload.</p> <p>The owner of a workload can share the workload with other Amazon Web Services accounts, users, an organization, and organizational units (OUs) in the same Amazon Web Services Region. Only the owner of a workload can delete it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/wellarchitected/latest/userguide/define-workload.html">Defining a Workload</a> in the <i>Well-Architected Tool User Guide</i>.</p> <important> <p>Either <code>AwsRegions</code>, <code>NonAwsRegions</code>, or both must be specified when creating a workload.</p> <p>You also must specify <code>ReviewOwner</code>, even though the parameter is listed as not being required in the following section. </p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
          v.description(
            '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
          ),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(250)),
          v.description('The description for the workload.'),
        ),
        Environment: v.pipe(
          v.picklist(['PRODUCTION', 'PREPRODUCTION']),
          v.description('The environment for the workload.'),
        ),
        AccountIds: v.optional(
          v.pipe(
            v.pipe(v.array(AwsAccountIdSchema), v.maxLength(100)),
            v.description(
              'The list of Amazon Web Services account IDs associated with the workload.',
            ),
          ),
        ),
        AwsRegions: v.optional(
          v.pipe(
            v.pipe(v.array(AwsRegionSchema), v.maxLength(50)),
            v.description(
              'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
            ),
          ),
        ),
        NonAwsRegions: v.optional(
          v.pipe(
            v.pipe(v.array(WorkloadNonAwsRegionSchema), v.maxLength(5)),
            v.description(
              ' The list of non-Amazon Web Services Regions associated with the workload.',
            ),
          ),
        ),
        PillarPriorities: v.optional(
          v.pipe(
            v.array(PillarIdSchema),
            v.description(
              'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
            ),
          ),
        ),
        ArchitecturalDesign: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
              v.maxCodePoints(2048),
            ),
            v.description('The URL of the architectural design for the workload.'),
          ),
        ),
        ReviewOwner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
            v.description(
              'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
            ),
          ),
        ),
        IndustryType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
            ),
          ),
        ),
        Industry: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The industry for the workload.'),
          ),
        ),
        Lenses: v.pipe(
          v.array(LensAliasSchema),
          v.description(
            'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
          ),
        ),
        Notes: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2084)),
            v.description('The notes associated with the workload.'),
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to be associated with the workload.'),
          ),
        ),
        DiscoveryConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TrustedAdvisorIntegrationStatus: v.intersect([
                  TrustedAdvisorIntegrationStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Discovery integration status in respect to Trusted Advisor for the workload.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Discovery configuration associated to the workload.'),
          ),
        ),
        Applications: v.optional(
          v.pipe(
            v.pipe(v.array(ApplicationArnSchema), v.maxLength(1)),
            v.description('List of AppRegistry application ARNs associated to the workload.'),
          ),
        ),
      }),
    )
    .output(CreateWorkloadOutputSchema),
  getWorkloadsWorkloadIdShares: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}/shares',
      description: 'List the workload shares associated with the workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        SharedWithPrefix: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(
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
        Status: v.optional(
          v.pipe(
            v.picklist([
              'ACCEPTED',
              'REJECTED',
              'PENDING',
              'REVOKED',
              'EXPIRED',
              'ASSOCIATING',
              'ASSOCIATED',
              'FAILED',
            ]),
            v.description('The status of a workload share.'),
          ),
        ),
      }),
    )
    .output(ListWorkloadSharesOutputSchema),
  postWorkloadsWorkloadIdShares: oc
    .route({
      method: 'POST',
      path: '/workloads/{WorkloadId}/shares',
      description:
        '<p>Create a workload share.</p> <p>The owner of a workload can share it with other Amazon Web Services accounts and users in the same Amazon Web Services Region. Shared access to a workload is not removed until the workload invitation is deleted.</p> <p>If you share a workload with an organization or OU, all accounts in the organization or OU are granted access to the workload.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/wellarchitected/latest/userguide/workloads-sharing.html">Sharing a workload</a> in the <i>Well-Architected Tool User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        SharedWith: v.pipe(
          v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
          ),
        ),
        PermissionType: v.pipe(
          v.picklist(['READONLY', 'CONTRIBUTOR']),
          v.description('Permission granted on a workload share.'),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    )
    .output(CreateWorkloadShareOutputSchema),
  deleteLensesLensAliasClientRequestTokenLensStatus: oc
    .route({
      method: 'DELETE',
      path: '/lenses/{LensAlias}#ClientRequestToken&LensStatus',
      description:
        '<p>Delete an existing lens.</p> <p>Only the owner of a lens can delete it. After the lens is deleted, Amazon Web Services accounts and users that you shared the lens with can continue to use it, but they will no longer be able to apply it to new workloads. </p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
        LensStatus: v.picklist(['ALL', 'DRAFT', 'PUBLISHED']),
      }),
    ),
  deleteLensesLensAliasSharesShareIdClientRequestToken: oc
    .route({
      method: 'DELETE',
      path: '/lenses/{LensAlias}/shares/{ShareId}#ClientRequestToken',
      description:
        '<p>Delete a lens share.</p> <p>After the lens share is deleted, Amazon Web Services accounts, users, organizations, and organizational units (OUs) that you shared the lens with can continue to use it, but they will no longer be able to apply it to new workloads.</p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ShareId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description('The ID associated with the workload share.'),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    ),
  deleteWorkloadsWorkloadIdClientRequestToken: oc
    .route({
      method: 'DELETE',
      path: '/workloads/{WorkloadId}#ClientRequestToken',
      description: 'Delete an existing workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    ),
  deleteWorkloadsWorkloadIdSharesShareIdClientRequestToken: oc
    .route({
      method: 'DELETE',
      path: '/workloads/{WorkloadId}/shares/{ShareId}#ClientRequestToken',
      description: 'Delete a workload share.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ShareId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description('The ID associated with the workload share.'),
        ),
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    ),
  patchWorkloadsWorkloadIdDisassociateLenses: oc
    .route({
      method: 'PATCH',
      path: '/workloads/{WorkloadId}/disassociateLenses',
      description:
        '<p>Disassociate a lens from a workload.</p> <p>Up to 10 lenses can be disassociated from a workload in a single API operation.</p> <note> <p>The Amazon Web Services Well-Architected Framework lens (<code>wellarchitected</code>) cannot be removed from a workload.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAliases: v.pipe(
          v.pipe(v.array(LensAliasSchema), v.minLength(1)),
          v.description(
            '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
      }),
    ),
  getLensesLensAliasExport: oc
    .route({
      method: 'GET',
      path: '/lenses/{LensAlias}/export',
      description:
        '<p>Export an existing lens.</p> <p>Only the owner of a lens can export it. Lenses provided by Amazon Web Services (Amazon Web Services Official Content) cannot be exported.</p> <p>Lenses are defined in JSON. For more information, see <a href="https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-format-specification.html">JSON format specification</a> in the <i>Well-Architected Tool User Guide</i>.</p> <note> <p> <b>Disclaimer</b> </p> <p>Do not include or gather personal identifiable information (PII) of end users or other identifiable individuals in or via your custom lenses. If your custom lens or those shared with you and used in your account do include or collect PII you are responsible for: ensuring that the included PII is processed in accordance with applicable law, providing adequate privacy notices, and obtaining necessary consents for processing such data.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        LensVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
      }),
    )
    .output(ExportLensOutputSchema),
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers/{QuestionId}',
      description: 'Get the answer to a specific question in a workload review.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        QuestionId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The ID of the question.'),
        ),
        MilestoneNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
      }),
    )
    .output(GetAnswerOutputSchema),
  patchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId: oc
    .route({
      method: 'PATCH',
      path: '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers/{QuestionId}',
      description: 'Update the answer to a specific question in a workload review.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        QuestionId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The ID of the question.'),
        ),
        SelectedChoices: v.optional(
          v.pipe(
            v.array(ChoiceIdSchema),
            v.description(
              '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
            ),
          ),
        ),
        ChoiceUpdates: v.optional(
          v.pipe(
            v.record(v.string(), ChoiceUpdateSchema),
            v.description(
              'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
            ),
          ),
        ),
        Notes: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2084)),
            v.description('The notes associated with the workload.'),
          ),
        ),
        IsApplicable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Defines whether this question is applicable to a lens review.'),
          ),
        ),
        Reason: v.optional(
          v.pipe(
            v.picklist([
              'OUT_OF_SCOPE',
              'BUSINESS_PRIORITIES',
              'ARCHITECTURE_CONSTRAINTS',
              'OTHER',
              'NONE',
            ]),
            v.description('The reason why a question is not applicable to your workload.'),
          ),
        ),
      }),
    )
    .output(UpdateAnswerOutputSchema),
  getConsolidatedReportFormat: oc
    .route({
      method: 'GET',
      path: '/consolidatedReport#Format',
      description:
        '<p>Get a consolidated report of your workloads.</p> <p>You can optionally choose to include workloads that have been shared with you.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Format: v.picklist(['PDF', 'JSON']),
        IncludeSharedResources: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 15 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(15),
          ),
        ),
      }),
    )
    .output(GetConsolidatedReportOutputSchema),
  getLensesLensAlias: oc
    .route({
      method: 'GET',
      path: '/lenses/{LensAlias}',
      description: 'Get an existing lens.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        LensVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
      }),
    )
    .output(GetLensOutputSchema),
  getWorkloadsWorkloadIdLensReviewsLensAlias: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}/lensReviews/{LensAlias}',
      description: 'Get lens review.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        MilestoneNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
      }),
    )
    .output(GetLensReviewOutputSchema),
  patchWorkloadsWorkloadIdLensReviewsLensAlias: oc
    .route({
      method: 'PATCH',
      path: '/workloads/{WorkloadId}/lensReviews/{LensAlias}',
      description: 'Update lens review for a particular workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        LensNotes: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2084)),
            v.description('The notes associated with the workload.'),
          ),
        ),
        PillarNotes: v.optional(
          v.pipe(
            v.record(v.string(), NotesSchema),
            v.description('List of pillar notes of a lens review in a workload.'),
          ),
        ),
      }),
    )
    .output(UpdateLensReviewOutputSchema),
  getWorkloadsWorkloadIdLensReviewsLensAliasReport: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}/lensReviews/{LensAlias}/report',
      description: 'Get lens review report.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        MilestoneNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
      }),
    )
    .output(GetLensReviewReportOutputSchema),
  getLensesLensAliasVersionDifference: oc
    .route({
      method: 'GET',
      path: '/lenses/{LensAlias}/versionDifference',
      description: 'Get lens version differences.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        BaseLensVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
        TargetLensVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
      }),
    )
    .output(GetLensVersionDifferenceOutputSchema),
  getWorkloadsWorkloadIdMilestonesMilestoneNumber: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}/milestones/{MilestoneNumber}',
      description: 'Get a milestone for an existing workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        MilestoneNumber: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.description(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
        ),
      }),
    )
    .output(GetMilestoneOutputSchema),
  getWorkloadsWorkloadId: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}',
      description: 'Get an existing workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
      }),
    )
    .output(GetWorkloadOutputSchema),
  patchWorkloadsWorkloadId: oc
    .route({
      method: 'PATCH',
      path: '/workloads/{WorkloadId}',
      description: 'Update an existing workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        WorkloadName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
            v.description(
              '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
            ),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(250)),
            v.description('The description for the workload.'),
          ),
        ),
        Environment: v.optional(
          v.pipe(
            v.picklist(['PRODUCTION', 'PREPRODUCTION']),
            v.description('The environment for the workload.'),
          ),
        ),
        AccountIds: v.optional(
          v.pipe(
            v.pipe(v.array(AwsAccountIdSchema), v.maxLength(100)),
            v.description(
              'The list of Amazon Web Services account IDs associated with the workload.',
            ),
          ),
        ),
        AwsRegions: v.optional(
          v.pipe(
            v.pipe(v.array(AwsRegionSchema), v.maxLength(50)),
            v.description(
              'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
            ),
          ),
        ),
        NonAwsRegions: v.optional(
          v.pipe(
            v.pipe(v.array(WorkloadNonAwsRegionSchema), v.maxLength(5)),
            v.description(
              ' The list of non-Amazon Web Services Regions associated with the workload.',
            ),
          ),
        ),
        PillarPriorities: v.optional(
          v.pipe(
            v.array(PillarIdSchema),
            v.description(
              'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
            ),
          ),
        ),
        ArchitecturalDesign: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
              v.maxCodePoints(2048),
            ),
            v.description('The URL of the architectural design for the workload.'),
          ),
        ),
        ReviewOwner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
            v.description(
              'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
            ),
          ),
        ),
        IsReviewOwnerUpdateAcknowledged: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
            ),
          ),
        ),
        IndustryType: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
            ),
          ),
        ),
        Industry: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The industry for the workload.'),
          ),
        ),
        Notes: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2084)),
            v.description('The notes associated with the workload.'),
          ),
        ),
        ImprovementStatus: v.optional(
          v.pipe(
            v.picklist([
              'NOT_APPLICABLE',
              'NOT_STARTED',
              'IN_PROGRESS',
              'COMPLETE',
              'RISK_ACKNOWLEDGED',
            ]),
            v.description('The improvement status for a workload.'),
          ),
        ),
        DiscoveryConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TrustedAdvisorIntegrationStatus: v.intersect([
                  TrustedAdvisorIntegrationStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Discovery integration status in respect to Trusted Advisor for the workload.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Discovery configuration associated to the workload.'),
          ),
        ),
        Applications: v.optional(
          v.pipe(
            v.pipe(v.array(ApplicationArnSchema), v.maxLength(1)),
            v.description('List of AppRegistry application ARNs to associate to the workload.'),
          ),
        ),
      }),
    )
    .output(UpdateWorkloadOutputSchema),
  putImportLens: oc
    .route({
      method: 'PUT',
      path: '/importLens',
      description:
        '<p>Import a new custom lens or update an existing custom lens.</p> <p>To update an existing custom lens, specify its ARN as the <code>LensAlias</code>. If no ARN is specified, a new custom lens is created.</p> <p>The new or updated lens will have a status of <code>DRAFT</code>. The lens cannot be applied to workloads or shared with other Amazon Web Services accounts until it\'s published with <a>CreateLensVersion</a>.</p> <p>Lenses are defined in JSON. For more information, see <a href="https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-format-specification.html">JSON format specification</a> in the <i>Well-Architected Tool User Guide</i>.</p> <p>A custom lens cannot exceed 500 KB in size.</p> <note> <p> <b>Disclaimer</b> </p> <p>Do not include or gather personal identifiable information (PII) of end users or other identifiable individuals in or via your custom lenses. If your custom lens or those shared with you and used in your account do include or collect PII you are responsible for: ensuring that the included PII is processed in accordance with applicable law, providing adequate privacy notices, and obtaining necessary consents for processing such data.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        LensAlias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
            ),
          ),
        ),
        JSONString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500000)),
          v.description('The JSON representation of a lens.'),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Tags to associate to a lens.'),
          ),
        ),
      }),
    )
    .output(ImportLensOutputSchema),
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswers: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}/lensReviews/{LensAlias}/answers',
      description: 'List of answers for a particular workload and lens.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        PillarId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
            ),
          ),
        ),
        MilestoneNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(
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
      }),
    )
    .output(ListAnswersOutputSchema),
  postWorkloadsWorkloadIdChecks: oc
    .route({
      method: 'POST',
      path: '/workloads/{WorkloadId}/checks',
      description: 'List of Trusted Advisor check details by account related to the workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        LensArn: v.pipe(v.string(), v.description('Well-Architected Lens ARN.')),
        PillarId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          ),
        ),
        QuestionId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The ID of the question.'),
        ),
        ChoiceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The ID of a choice.'),
        ),
      }),
    )
    .output(ListCheckDetailsOutputSchema),
  postWorkloadsWorkloadIdCheckSummaries: oc
    .route({
      method: 'POST',
      path: '/workloads/{WorkloadId}/checkSummaries',
      description:
        'List of Trusted Advisor checks summarized for all accounts related to the workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        LensArn: v.pipe(v.string(), v.description('Well-Architected Lens ARN.')),
        PillarId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          ),
        ),
        QuestionId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The ID of the question.'),
        ),
        ChoiceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The ID of a choice.'),
        ),
      }),
    )
    .output(ListCheckSummariesOutputSchema),
  getWorkloadsWorkloadIdLensReviewsLensAliasImprovements: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}/lensReviews/{LensAlias}/improvements',
      description: 'List lens review improvements.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        PillarId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
            ),
          ),
        ),
        MilestoneNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(ListLensReviewImprovementsOutputSchema),
  getWorkloadsWorkloadIdLensReviews: oc
    .route({
      method: 'GET',
      path: '/workloads/{WorkloadId}/lensReviews',
      description: 'List lens reviews for a particular workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        MilestoneNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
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
            v.description('The maximum number of results to return for this request.'),
          ),
        ),
      }),
    )
    .output(ListLensReviewsOutputSchema),
  getLenses: oc
    .route({
      method: 'GET',
      path: '/lenses',
      description: 'List the available lenses.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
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
            v.description('The maximum number of results to return for this request.'),
          ),
        ),
        LensType: v.optional(v.picklist(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF'])),
        LensStatus: v.optional(v.picklist(['ALL', 'DRAFT', 'PUBLISHED'])),
        LensName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The full name of the lens.'),
          ),
        ),
      }),
    )
    .output(ListLensesOutputSchema),
  postWorkloadsWorkloadIdMilestonesSummaries: oc
    .route({
      method: 'POST',
      path: '/workloads/{WorkloadId}/milestonesSummaries',
      description: 'List all milestones for an existing workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListMilestonesOutputSchema),
  postNotifications: oc
    .route({
      method: 'POST',
      path: '/notifications',
      description: 'List lens notifications.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        WorkloadId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
            v.description(
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
            ),
          ),
        ),
      }),
    )
    .output(ListNotificationsOutputSchema),
  getShareInvitations: oc
    .route({
      method: 'GET',
      path: '/shareInvitations',
      description: 'List the workload invitations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadNamePrefix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'An optional string added to the beginning of each workload name returned in the results.',
            ),
          ),
        ),
        LensNamePrefix: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        ShareResourceType: v.optional(v.picklist(['WORKLOAD', 'LENS'])),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(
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
      }),
    )
    .output(ListShareInvitationsOutputSchema),
  getTagsWorkloadArn: oc
    .route({
      method: 'GET',
      path: '/tags/{WorkloadArn}',
      description:
        '<p>List the tags for a resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({ WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')) }),
    )
    .output(ListTagsForResourceOutputSchema),
  postTagsWorkloadArn: oc
    .route({
      method: 'POST',
      path: '/tags/{WorkloadArn}',
      description:
        '<p>Adds one or more tags to the specified resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags for the resource.'),
        ),
      }),
    )
    .output(TagResourceOutputSchema),
  postWorkloadsSummaries: oc
    .route({
      method: 'POST',
      path: '/workloadsSummaries',
      description: 'Paginated list of workloads.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        WorkloadNamePrefix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'An optional string added to the beginning of each workload name returned in the results.',
            ),
          ),
        ),
      }),
    )
    .output(ListWorkloadsOutputSchema),
  deleteTagsWorkloadArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{WorkloadArn}#tagKeys',
      description:
        '<p>Deletes specified tags from a resource.</p> <note> <p>The WorkloadArn parameter can be either a workload ARN or a custom lens ARN.</p> </note> <p>To specify multiple tags, use separate <b>tagKeys</b> parameters, for example:</p> <p> <code>DELETE /tags/WorkloadArn?tagKeys=key1&amp;tagKeys=key2</code> </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadArn: v.pipe(v.string(), v.description('The ARN for the workload.')),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceOutputSchema),
  patchGlobalSettings: oc
    .route({
      method: 'PATCH',
      path: '/global-settings',
      description:
        'Updates whether the Amazon Web Services account is opted into organization sharing features.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          OrganizationSharingStatus: v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description('The status of organization sharing settings.'),
          ),
        }),
      ),
    ),
  patchShareInvitationsShareInvitationId: oc
    .route({
      method: 'PATCH',
      path: '/shareInvitations/{ShareInvitationId}',
      description:
        '<p>Update a workload or custom lens share invitation.</p> <note> <p>This API operation can be called independently of any resource. Previous documentation implied that a workload ARN must be specified.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ShareInvitationId: v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
        ShareInvitationAction: v.pipe(
          v.picklist(['ACCEPT', 'REJECT']),
          v.description('Share invitation action taken by contributor.'),
        ),
      }),
    )
    .output(UpdateShareInvitationOutputSchema),
  patchWorkloadsWorkloadIdSharesShareId: oc
    .route({
      method: 'PATCH',
      path: '/workloads/{WorkloadId}/shares/{ShareId}',
      description: 'Update a workload share.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ShareId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description('The ID associated with the workload share.'),
        ),
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        PermissionType: v.pipe(
          v.picklist(['READONLY', 'CONTRIBUTOR']),
          v.description('Permission granted on a workload share.'),
        ),
      }),
    )
    .output(UpdateWorkloadShareOutputSchema),
  putWorkloadsWorkloadIdLensReviewsLensAliasUpgrade: oc
    .route({
      method: 'PUT',
      path: '/workloads/{WorkloadId}/lensReviews/{LensAlias}/upgrade',
      description: 'Upgrade lens review for a particular workload.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        MilestoneName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
          v.description(
            '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
            ),
          ),
        ),
      }),
    ),
}
