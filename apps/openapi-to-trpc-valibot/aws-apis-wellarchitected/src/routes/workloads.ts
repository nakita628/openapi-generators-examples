import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApplicationArnSchema,
  AwsAccountIdSchema,
  AwsRegionSchema,
  ChoiceIdSchema,
  ChoiceUpdateSchema,
  CreateMilestoneOutputSchema,
  CreateWorkloadOutputSchema,
  CreateWorkloadShareOutputSchema,
  GetAnswerOutputSchema,
  GetLensReviewOutputSchema,
  GetLensReviewReportOutputSchema,
  GetMilestoneOutputSchema,
  GetWorkloadOutputSchema,
  LensAliasSchema,
  ListAnswersOutputSchema,
  ListCheckDetailsOutputSchema,
  ListCheckSummariesOutputSchema,
  ListLensReviewImprovementsOutputSchema,
  ListLensReviewsOutputSchema,
  ListMilestonesOutputSchema,
  ListWorkloadSharesOutputSchema,
  NotesSchema,
  PillarIdSchema,
  TagValueSchema,
  TrustedAdvisorIntegrationStatusSchema,
  UpdateAnswerOutputSchema,
  UpdateLensReviewOutputSchema,
  UpdateWorkloadOutputSchema,
  UpdateWorkloadShareOutputSchema,
  WorkloadNonAwsRegionSchema,
} from '../components'

const t = initTRPC.create()

export const workloadsRouter = t.router({
  patchWorkloadsWorkloadIdAssociateLenses: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdMilestones: t.procedure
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
    .output(CreateMilestoneOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloads: t.procedure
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
    .output(CreateWorkloadOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdShares: t.procedure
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
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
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
    .output(ListWorkloadSharesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdShares: t.procedure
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
    .output(CreateWorkloadShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkloadsWorkloadIdClientRequestToken: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkloadsWorkloadIdSharesShareIdClientRequestToken: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdDisassociateLenses: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId: t.procedure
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
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
      }),
    )
    .output(GetAnswerOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId: t.procedure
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
    .output(UpdateAnswerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAlias: t.procedure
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
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
      }),
    )
    .output(GetLensReviewOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdLensReviewsLensAlias: t.procedure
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
    .output(UpdateLensReviewOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasReport: t.procedure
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
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description(
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            ),
          ),
        ),
      }),
    )
    .output(GetLensReviewReportOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdMilestonesMilestoneNumber: t.procedure
    .input(
      v.object({
        WorkloadId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        ),
        MilestoneNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
        ),
      }),
    )
    .output(GetMilestoneOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadId: t.procedure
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
    .output(GetWorkloadOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadId: t.procedure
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
    .output(UpdateWorkloadOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswers: t.procedure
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
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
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
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
      }),
    )
    .output(ListAnswersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdChecks: t.procedure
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
    .output(ListCheckDetailsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdCheckSummaries: t.procedure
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
    .output(ListCheckSummariesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasImprovements: t.procedure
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
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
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
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(ListLensReviewImprovementsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviews: t.procedure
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
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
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
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description('The maximum number of results to return for this request.'),
          ),
        ),
      }),
    )
    .output(ListLensReviewsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdMilestonesSummaries: t.procedure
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
    .output(ListMilestonesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdSharesShareId: t.procedure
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
    .output(UpdateWorkloadShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkloadsWorkloadIdLensReviewsLensAliasUpgrade: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
