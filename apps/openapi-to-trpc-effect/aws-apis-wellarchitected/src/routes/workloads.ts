import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAliases: Schema.Array(LensAliasSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdMilestones: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          MilestoneName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
          }),
          ClientRequestToken: Schema.String.annotate({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMilestoneOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
          }),
          Description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ description: 'The description for the workload.' }),
          Environment: Schema.Literals(['PRODUCTION', 'PREPRODUCTION']).annotate({
            description: 'The environment for the workload.',
          }),
          AccountIds: Schema.optionalKey(
            Schema.Array(AwsAccountIdSchema)
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'The list of Amazon Web Services account IDs associated with the workload.',
              }),
          ),
          AwsRegions: Schema.optionalKey(
            Schema.Array(AwsRegionSchema)
              .check(Schema.isMaxLength(50))
              .annotate({
                description:
                  'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
              }),
          ),
          NonAwsRegions: Schema.optionalKey(
            Schema.Array(WorkloadNonAwsRegionSchema)
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  ' The list of non-Amazon Web Services Regions associated with the workload.',
              }),
          ),
          PillarPriorities: Schema.optionalKey(
            Schema.Array(PillarIdSchema).annotate({
              description:
                'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
            }),
          ),
          ArchitecturalDesign: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The URL of the architectural design for the workload.' }),
          ),
          ReviewOwner: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
            }),
          ),
          IndustryType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
            }),
          ),
          Industry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The industry for the workload.' }),
          ),
          Lenses: Schema.Array(LensAliasSchema).annotate({
            description:
              'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
          }),
          Notes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2084, {
                expected: 'a string of at most 2084 characters',
              }),
            ).annotate({ description: 'The notes associated with the workload.' }),
          ),
          ClientRequestToken: Schema.String.annotate({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'The tags to be associated with the workload.',
            }),
          ),
          DiscoveryConfig: Schema.optionalKey(
            Schema.Struct({
              TrustedAdvisorIntegrationStatus: Schema.optionalKey(
                (() => {
                  const M0 = TrustedAdvisorIntegrationStatusSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Discovery integration status in respect to Trusted Advisor for the workload.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Discovery configuration associated to the workload.' }),
          ),
          Applications: Schema.optionalKey(
            Schema.Array(ApplicationArnSchema)
              .check(Schema.isMaxLength(1))
              .annotate({
                description: 'List of AppRegistry application ARNs associated to the workload.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWorkloadOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          SharedWithPrefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token to use to retrieve the next set of results.',
            }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          Status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'REJECTED',
              'PENDING',
              'REVOKED',
              'EXPIRED',
              'ASSOCIATING',
              'ASSOCIATED',
              'FAILED',
            ]).annotate({ description: 'The status of a workload share.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkloadSharesOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdShares: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          SharedWith: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 12, {
              expected: 'a string of at least 12 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
          }),
          PermissionType: Schema.Literals(['READONLY', 'CONTRIBUTOR']).annotate({
            description: 'Permission granted on a workload share.',
          }),
          ClientRequestToken: Schema.String.annotate({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateWorkloadShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkloadsWorkloadIdClientRequestToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          ClientRequestToken: Schema.String.annotate({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkloadsWorkloadIdSharesShareIdClientRequestToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ShareId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description: 'The ID associated with the workload share.',
          }),
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          ClientRequestToken: Schema.String.annotate({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdDisassociateLenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAliases: Schema.Array(LensAliasSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAlias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
          QuestionId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The ID of the question.' }),
          MilestoneNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAnswerOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAlias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
          QuestionId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The ID of the question.' }),
          SelectedChoices: Schema.optionalKey(
            Schema.Array(ChoiceIdSchema).annotate({
              description:
                '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
            }),
          ),
          ChoiceUpdates: Schema.optionalKey(
            Schema.Record(Schema.String, ChoiceUpdateSchema).annotate({
              description:
                'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
            }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2084, {
                expected: 'a string of at most 2084 characters',
              }),
            ).annotate({ description: 'The notes associated with the workload.' }),
          ),
          IsApplicable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines whether this question is applicable to a lens review.',
            }),
          ),
          Reason: Schema.optionalKey(
            Schema.Literals([
              'OUT_OF_SCOPE',
              'BUSINESS_PRIORITIES',
              'ARCHITECTURE_CONSTRAINTS',
              'OTHER',
              'NONE',
            ]).annotate({
              description: 'The reason why a question is not applicable to your workload.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAnswerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAlias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
          MilestoneNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLensReviewOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdLensReviewsLensAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAlias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
          LensNotes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2084, {
                expected: 'a string of at most 2084 characters',
              }),
            ).annotate({ description: 'The notes associated with the workload.' }),
          ),
          PillarNotes: Schema.optionalKey(
            Schema.Record(Schema.String, NotesSchema).annotate({
              description: 'List of pillar notes of a lens review in a workload.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLensReviewOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAlias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
          MilestoneNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLensReviewReportOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdMilestonesMilestoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          MilestoneNumber: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMilestoneOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkloadOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          WorkloadName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'The description for the workload.' }),
          ),
          Environment: Schema.optionalKey(
            Schema.Literals(['PRODUCTION', 'PREPRODUCTION']).annotate({
              description: 'The environment for the workload.',
            }),
          ),
          AccountIds: Schema.optionalKey(
            Schema.Array(AwsAccountIdSchema)
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'The list of Amazon Web Services account IDs associated with the workload.',
              }),
          ),
          AwsRegions: Schema.optionalKey(
            Schema.Array(AwsRegionSchema)
              .check(Schema.isMaxLength(50))
              .annotate({
                description:
                  'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
              }),
          ),
          NonAwsRegions: Schema.optionalKey(
            Schema.Array(WorkloadNonAwsRegionSchema)
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  ' The list of non-Amazon Web Services Regions associated with the workload.',
              }),
          ),
          PillarPriorities: Schema.optionalKey(
            Schema.Array(PillarIdSchema).annotate({
              description:
                'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
            }),
          ),
          ArchitecturalDesign: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The URL of the architectural design for the workload.' }),
          ),
          ReviewOwner: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
            }),
          ),
          IsReviewOwnerUpdateAcknowledged: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
            }),
          ),
          IndustryType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
            }),
          ),
          Industry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The industry for the workload.' }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2084, {
                expected: 'a string of at most 2084 characters',
              }),
            ).annotate({ description: 'The notes associated with the workload.' }),
          ),
          ImprovementStatus: Schema.optionalKey(
            Schema.Literals([
              'NOT_APPLICABLE',
              'NOT_STARTED',
              'IN_PROGRESS',
              'COMPLETE',
              'RISK_ACKNOWLEDGED',
            ]).annotate({ description: 'The improvement status for a workload.' }),
          ),
          DiscoveryConfig: Schema.optionalKey(
            Schema.Struct({
              TrustedAdvisorIntegrationStatus: Schema.optionalKey(
                (() => {
                  const M0 = TrustedAdvisorIntegrationStatusSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Discovery integration status in respect to Trusted Advisor for the workload.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Discovery configuration associated to the workload.' }),
          ),
          Applications: Schema.optionalKey(
            Schema.Array(ApplicationArnSchema)
              .check(Schema.isMaxLength(1))
              .annotate({
                description: 'List of AppRegistry application ARNs to associate to the workload.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWorkloadOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasAnswers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAlias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
          PillarId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
            }),
          ),
          MilestoneNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            }),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token to use to retrieve the next set of results.',
            }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnswersOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          LensArn: Schema.String.annotate({ description: 'Well-Architected Lens ARN.' }),
          PillarId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          }),
          QuestionId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The ID of the question.' }),
          ChoiceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The ID of a choice.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCheckDetailsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdCheckSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          LensArn: Schema.String.annotate({ description: 'Well-Architected Lens ARN.' }),
          PillarId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          }),
          QuestionId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The ID of the question.' }),
          ChoiceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'The ID of a choice.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCheckSummariesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviewsLensAliasImprovements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAlias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
          PillarId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
            }),
          ),
          MilestoneNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            }),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token to use to retrieve the next set of results.',
            }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLensReviewImprovementsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkloadsWorkloadIdLensReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          MilestoneNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
            }),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The token to use to retrieve the next set of results.',
            }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ).annotate({
              description: 'The maximum number of results to return for this request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLensReviewsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkloadsWorkloadIdMilestonesSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMilestonesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkloadsWorkloadIdSharesShareId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ShareId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description: 'The ID associated with the workload share.',
          }),
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          PermissionType: Schema.Literals(['READONLY', 'CONTRIBUTOR']).annotate({
            description: 'Permission granted on a workload share.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWorkloadShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkloadsWorkloadIdLensReviewsLensAliasUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
            description:
              'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          }),
          LensAlias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
          MilestoneName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
          }),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
