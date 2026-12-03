import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAliases: z
          .array(LensAliasSchema)
          .min(1)
          .meta({
            description:
              '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdMilestones: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        MilestoneName: z
          .string()
          .min(3)
          .max(100)
          .meta({
            description:
              '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
          }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
      }),
    )
    .output(CreateMilestoneOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloads: t.procedure
    .input(
      z.object({
        WorkloadName: z
          .string()
          .min(3)
          .max(100)
          .meta({
            description:
              '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
          }),
        Description: z
          .string()
          .min(3)
          .max(250)
          .meta({ description: 'The description for the workload.' }),
        Environment: z
          .enum(['PRODUCTION', 'PREPRODUCTION'])
          .meta({ description: 'The environment for the workload.' }),
        AccountIds: z
          .array(AwsAccountIdSchema)
          .max(100)
          .meta({
            description:
              'The list of Amazon Web Services account IDs associated with the workload.',
          })
          .exactOptional(),
        AwsRegions: z
          .array(AwsRegionSchema)
          .max(50)
          .meta({
            description:
              'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
          })
          .exactOptional(),
        NonAwsRegions: z
          .array(WorkloadNonAwsRegionSchema)
          .max(5)
          .meta({
            description:
              ' The list of non-Amazon Web Services Regions associated with the workload.',
          })
          .exactOptional(),
        PillarPriorities: z
          .array(PillarIdSchema)
          .meta({
            description:
              'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
          })
          .exactOptional(),
        ArchitecturalDesign: z
          .string()
          .regex(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
          .max(2048)
          .meta({ description: 'The URL of the architectural design for the workload.' })
          .exactOptional(),
        ReviewOwner: z
          .string()
          .min(3)
          .max(255)
          .meta({
            description:
              'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
          })
          .exactOptional(),
        IndustryType: z
          .string()
          .max(100)
          .meta({
            description:
              '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
          })
          .exactOptional(),
        Industry: z
          .string()
          .max(100)
          .meta({ description: 'The industry for the workload.' })
          .exactOptional(),
        Lenses: z
          .array(LensAliasSchema)
          .meta({
            description:
              'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
          }),
        Notes: z
          .string()
          .max(2084)
          .meta({ description: 'The notes associated with the workload.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to be associated with the workload.' })
          .exactOptional(),
        DiscoveryConfig: z
          .object({
            TrustedAdvisorIntegrationStatus: z
              .intersection(
                TrustedAdvisorIntegrationStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Discovery integration status in respect to Trusted Advisor for the workload.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Discovery configuration associated to the workload.' })
          .exactOptional(),
        Applications: z
          .array(ApplicationArnSchema)
          .max(1)
          .meta({ description: 'List of AppRegistry application ARNs associated to the workload.' })
          .exactOptional(),
      }),
    )
    .output(CreateWorkloadOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdShares: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        SharedWithPrefix: z.string().max(100).exactOptional(),
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z.int().min(1).max(50).exactOptional(),
        Status: z
          .enum([
            'ACCEPTED',
            'REJECTED',
            'PENDING',
            'REVOKED',
            'EXPIRED',
            'ASSOCIATING',
            'ASSOCIATED',
            'FAILED',
          ])
          .meta({ description: 'The status of a workload share.' })
          .exactOptional(),
      }),
    )
    .output(ListWorkloadSharesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdShares: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        SharedWith: z
          .string()
          .min(12)
          .max(2048)
          .meta({
            description:
              'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
          }),
        PermissionType: z
          .enum(['READONLY', 'CONTRIBUTOR'])
          .meta({ description: 'Permission granted on a workload share.' }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
      }),
    )
    .output(CreateWorkloadShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkloadsWorkloadIdClientRequestToken: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkloadsWorkloadIdSharesShareIdClientRequestToken: t.procedure
    .input(
      z.object({
        ShareId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({ description: 'The ID associated with the workload share.' }),
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdDisassociateLenses: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAliases: z
          .array(LensAliasSchema)
          .min(1)
          .meta({
            description:
              '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        QuestionId: z.string().min(1).max(128).meta({ description: 'The ID of the question.' }),
        MilestoneNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(GetAnswerOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        QuestionId: z.string().min(1).max(128).meta({ description: 'The ID of the question.' }),
        SelectedChoices: z
          .array(ChoiceIdSchema)
          .meta({
            description:
              '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
          })
          .exactOptional(),
        ChoiceUpdates: z
          .record(z.string(), ChoiceUpdateSchema)
          .meta({
            description:
              'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
          })
          .exactOptional(),
        Notes: z
          .string()
          .max(2084)
          .meta({ description: 'The notes associated with the workload.' })
          .exactOptional(),
        IsApplicable: z
          .boolean()
          .meta({ description: 'Defines whether this question is applicable to a lens review.' })
          .exactOptional(),
        Reason: z
          .enum([
            'OUT_OF_SCOPE',
            'BUSINESS_PRIORITIES',
            'ARCHITECTURE_CONSTRAINTS',
            'OTHER',
            'NONE',
          ])
          .meta({ description: 'The reason why a question is not applicable to your workload.' })
          .exactOptional(),
      }),
    )
    .output(UpdateAnswerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAlias: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        MilestoneNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(GetLensReviewOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdLensReviewsLensAlias: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        LensNotes: z
          .string()
          .max(2084)
          .meta({ description: 'The notes associated with the workload.' })
          .exactOptional(),
        PillarNotes: z
          .record(z.string(), NotesSchema)
          .meta({ description: 'List of pillar notes of a lens review in a workload.' })
          .exactOptional(),
      }),
    )
    .output(UpdateLensReviewOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasReport: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        MilestoneNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(GetLensReviewReportOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdMilestonesMilestoneNumber: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        MilestoneNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          }),
      }),
    )
    .output(GetMilestoneOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadId: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
      }),
    )
    .output(GetWorkloadOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadId: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        WorkloadName: z
          .string()
          .min(3)
          .max(100)
          .meta({
            description:
              '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
          })
          .exactOptional(),
        Description: z
          .string()
          .min(3)
          .max(250)
          .meta({ description: 'The description for the workload.' })
          .exactOptional(),
        Environment: z
          .enum(['PRODUCTION', 'PREPRODUCTION'])
          .meta({ description: 'The environment for the workload.' })
          .exactOptional(),
        AccountIds: z
          .array(AwsAccountIdSchema)
          .max(100)
          .meta({
            description:
              'The list of Amazon Web Services account IDs associated with the workload.',
          })
          .exactOptional(),
        AwsRegions: z
          .array(AwsRegionSchema)
          .max(50)
          .meta({
            description:
              'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
          })
          .exactOptional(),
        NonAwsRegions: z
          .array(WorkloadNonAwsRegionSchema)
          .max(5)
          .meta({
            description:
              ' The list of non-Amazon Web Services Regions associated with the workload.',
          })
          .exactOptional(),
        PillarPriorities: z
          .array(PillarIdSchema)
          .meta({
            description:
              'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
          })
          .exactOptional(),
        ArchitecturalDesign: z
          .string()
          .regex(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
          .max(2048)
          .meta({ description: 'The URL of the architectural design for the workload.' })
          .exactOptional(),
        ReviewOwner: z
          .string()
          .min(3)
          .max(255)
          .meta({
            description:
              'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
          })
          .exactOptional(),
        IsReviewOwnerUpdateAcknowledged: z
          .boolean()
          .meta({
            description:
              '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
          })
          .exactOptional(),
        IndustryType: z
          .string()
          .max(100)
          .meta({
            description:
              '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
          })
          .exactOptional(),
        Industry: z
          .string()
          .max(100)
          .meta({ description: 'The industry for the workload.' })
          .exactOptional(),
        Notes: z
          .string()
          .max(2084)
          .meta({ description: 'The notes associated with the workload.' })
          .exactOptional(),
        ImprovementStatus: z
          .enum(['NOT_APPLICABLE', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'RISK_ACKNOWLEDGED'])
          .meta({ description: 'The improvement status for a workload.' })
          .exactOptional(),
        DiscoveryConfig: z
          .object({
            TrustedAdvisorIntegrationStatus: z
              .intersection(
                TrustedAdvisorIntegrationStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Discovery integration status in respect to Trusted Advisor for the workload.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Discovery configuration associated to the workload.' })
          .exactOptional(),
        Applications: z
          .array(ApplicationArnSchema)
          .max(1)
          .meta({
            description: 'List of AppRegistry application ARNs to associate to the workload.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateWorkloadOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswers: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        PillarId: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          })
          .exactOptional(),
        MilestoneNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(ListAnswersOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdChecks: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        LensArn: z.string().meta({ description: 'Well-Architected Lens ARN.' }),
        PillarId: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          }),
        QuestionId: z.string().min(1).max(128).meta({ description: 'The ID of the question.' }),
        ChoiceId: z.string().min(1).max(64).meta({ description: 'The ID of a choice.' }),
      }),
    )
    .output(ListCheckDetailsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdCheckSummaries: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        LensArn: z.string().meta({ description: 'Well-Architected Lens ARN.' }),
        PillarId: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          }),
        QuestionId: z.string().min(1).max(128).meta({ description: 'The ID of the question.' }),
        ChoiceId: z.string().min(1).max(64).meta({ description: 'The ID of a choice.' }),
      }),
    )
    .output(ListCheckSummariesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasImprovements: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        PillarId: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          })
          .exactOptional(),
        MilestoneNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListLensReviewImprovementsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviews: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        MilestoneNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          })
          .exactOptional(),
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The maximum number of results to return for this request.' })
          .exactOptional(),
      }),
    )
    .output(ListLensReviewsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdMilestonesSummaries: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMilestonesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdSharesShareId: t.procedure
    .input(
      z.object({
        ShareId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({ description: 'The ID associated with the workload share.' }),
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        PermissionType: z
          .enum(['READONLY', 'CONTRIBUTOR'])
          .meta({ description: 'Permission granted on a workload share.' }),
      }),
    )
    .output(UpdateWorkloadShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkloadsWorkloadIdLensReviewsLensAliasUpgrade: t.procedure
    .input(
      z.object({
        WorkloadId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        MilestoneName: z
          .string()
          .min(3)
          .max(100)
          .meta({
            description:
              '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
          }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
