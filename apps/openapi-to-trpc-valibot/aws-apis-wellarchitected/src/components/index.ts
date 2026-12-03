import * as v from 'valibot'

export const LensAliasSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description(
    '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
  ),
)

export type LensAliasSchema = v.InferOutput<typeof LensAliasSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ShareIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
  v.description('The ID associated with the workload share.'),
)

export type ShareIdSchema = v.InferOutput<typeof ShareIdSchema>

export const CreateLensShareOutputSchema = v.partial(v.object({ ShareId: ShareIdSchema }))

export type CreateLensShareOutputSchema = v.InferOutput<typeof CreateLensShareOutputSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LensArnSchema = v.string()

export type LensArnSchema = v.InferOutput<typeof LensArnSchema>

export const LensVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type LensVersionSchema = v.InferOutput<typeof LensVersionSchema>

export const CreateLensVersionOutputSchema = v.partial(
  v.object({
    LensArn: v.intersect([LensArnSchema, v.pipe(v.any(), v.description('The ARN for the lens.'))]),
    LensVersion: v.intersect([
      LensVersionSchema,
      v.pipe(v.any(), v.description('The version of the lens.')),
    ]),
  }),
)

export type CreateLensVersionOutputSchema = v.InferOutput<typeof CreateLensVersionOutputSchema>

export const WorkloadIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
  v.description(
    'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
  ),
)

export type WorkloadIdSchema = v.InferOutput<typeof WorkloadIdSchema>

export const MilestoneNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.description(
    '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
  ),
)

export type MilestoneNumberSchema = v.InferOutput<typeof MilestoneNumberSchema>

export const CreateMilestoneOutputSchema = v.pipe(
  v.partial(v.object({ WorkloadId: WorkloadIdSchema, MilestoneNumber: MilestoneNumberSchema })),
  v.description('Output of a create milestone call.'),
)

export type CreateMilestoneOutputSchema = v.InferOutput<typeof CreateMilestoneOutputSchema>

export const WorkloadArnSchema = v.pipe(v.string(), v.description('The ARN for the workload.'))

export type WorkloadArnSchema = v.InferOutput<typeof WorkloadArnSchema>

export const CreateWorkloadOutputSchema = v.pipe(
  v.partial(v.object({ WorkloadId: WorkloadIdSchema, WorkloadArn: WorkloadArnSchema })),
  v.description('Output of a create workload call.'),
)

export type CreateWorkloadOutputSchema = v.InferOutput<typeof CreateWorkloadOutputSchema>

export const AwsAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]{12}/)),
  v.description('An Amazon Web Services account ID.'),
)

export type AwsAccountIdSchema = v.InferOutput<typeof AwsAccountIdSchema>

export const AwsRegionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.description(
    'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
  ),
)

export type AwsRegionSchema = v.InferOutput<typeof AwsRegionSchema>

export const WorkloadNonAwsRegionSchema = v.pipe(
  v.string(),
  v.minCodePoints(3),
  v.maxCodePoints(25),
)

export type WorkloadNonAwsRegionSchema = v.InferOutput<typeof WorkloadNonAwsRegionSchema>

export const PillarIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description(
    '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
  ),
)

export type PillarIdSchema = v.InferOutput<typeof PillarIdSchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TrustedAdvisorIntegrationStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type TrustedAdvisorIntegrationStatusSchema = v.InferOutput<
  typeof TrustedAdvisorIntegrationStatusSchema
>

export const ApplicationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/,
  ),
  v.maxCodePoints(2084),
)

export type ApplicationArnSchema = v.InferOutput<typeof ApplicationArnSchema>

export const CreateWorkloadShareOutputSchema = v.pipe(
  v.partial(v.object({ WorkloadId: WorkloadIdSchema, ShareId: ShareIdSchema })),
  v.description('Input for Create Workload Share'),
)

export type CreateWorkloadShareOutputSchema = v.InferOutput<typeof CreateWorkloadShareOutputSchema>

export const LensJSONSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500000))

export type LensJSONSchema = v.InferOutput<typeof LensJSONSchema>

export const ExportLensOutputSchema = v.partial(
  v.object({
    LensJSON: v.intersect([
      LensJSONSchema,
      v.pipe(v.any(), v.description('The JSON representation of a lens.')),
    ]),
  }),
)

export type ExportLensOutputSchema = v.InferOutput<typeof ExportLensOutputSchema>

export const QuestionIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description('The ID of the question.'),
)

export type QuestionIdSchema = v.InferOutput<typeof QuestionIdSchema>

export const QuestionTitleSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.description('The title of the question.'),
)

export type QuestionTitleSchema = v.InferOutput<typeof QuestionTitleSchema>

export const QuestionDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.description('The description of the question.'),
)

export type QuestionDescriptionSchema = v.InferOutput<typeof QuestionDescriptionSchema>

export const ImprovementPlanUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.description(
    '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
  ),
)

export type ImprovementPlanUrlSchema = v.InferOutput<typeof ImprovementPlanUrlSchema>

export const HelpfulResourceUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.description(
    '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
  ),
)

export type HelpfulResourceUrlSchema = v.InferOutput<typeof HelpfulResourceUrlSchema>

export const DisplayTextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type DisplayTextSchema = v.InferOutput<typeof DisplayTextSchema>

export const ChoiceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('The ID of a choice.'),
)

export type ChoiceIdSchema = v.InferOutput<typeof ChoiceIdSchema>

export const ChoiceTitleSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.description('The title of a choice.'),
)

export type ChoiceTitleSchema = v.InferOutput<typeof ChoiceTitleSchema>

export const ChoiceDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.description('The description of a choice.'),
)

export type ChoiceDescriptionSchema = v.InferOutput<typeof ChoiceDescriptionSchema>

export const ChoiceContentDisplayTextSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ChoiceContentDisplayTextSchema = v.InferOutput<typeof ChoiceContentDisplayTextSchema>

export const ChoiceContentUrlSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type ChoiceContentUrlSchema = v.InferOutput<typeof ChoiceContentUrlSchema>

export const ChoiceContentSchema = v.pipe(
  v.partial(
    v.object({
      DisplayText: v.intersect([
        ChoiceContentDisplayTextSchema,
        v.pipe(v.any(), v.description('The display text for the choice content.')),
      ]),
      Url: v.intersect([
        ChoiceContentUrlSchema,
        v.pipe(v.any(), v.description('The URL for the choice content.')),
      ]),
    }),
  ),
  v.description('The choice content.'),
)

export type ChoiceContentSchema = v.InferOutput<typeof ChoiceContentSchema>

export const AdditionalResourceTypeSchema = v.picklist(['HELPFUL_RESOURCE', 'IMPROVEMENT_PLAN'])

export type AdditionalResourceTypeSchema = v.InferOutput<typeof AdditionalResourceTypeSchema>

export const UrlsSchema = v.array(ChoiceContentSchema)

export type UrlsSchema = v.InferOutput<typeof UrlsSchema>

export const AdditionalResourcesSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        AdditionalResourceTypeSchema,
        v.pipe(v.any(), v.description('Type of additional resource for a custom lens.')),
      ]),
      Content: v.intersect([
        UrlsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URLs for additional resources, either helpful resources or improvement plans, for a custom lens. Up to five additional URLs can be specified.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
  ),
)

export type AdditionalResourcesSchema = v.InferOutput<typeof AdditionalResourcesSchema>

export const AdditionalResourcesListSchema = v.array(AdditionalResourcesSchema)

export type AdditionalResourcesListSchema = v.InferOutput<typeof AdditionalResourcesListSchema>

export const ChoiceSchema = v.pipe(
  v.partial(
    v.object({
      ChoiceId: ChoiceIdSchema,
      Title: ChoiceTitleSchema,
      Description: ChoiceDescriptionSchema,
      HelpfulResource: v.intersect([
        ChoiceContentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The helpful resource (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one helpful resource.</p>',
          ),
        ),
      ]),
      ImprovementPlan: v.intersect([
        ChoiceContentSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The improvement plan (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one improvement plan.</p>',
          ),
        ),
      ]),
      AdditionalResources: v.intersect([
        AdditionalResourcesListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The additional resources for a choice in a custom lens.</p> <p>A choice can have up to two additional resources: one of type <code>HELPFUL_RESOURCE</code>, one of type <code>IMPROVEMENT_PLAN</code>, or both.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A choice available to answer question.'),
)

export type ChoiceSchema = v.InferOutput<typeof ChoiceSchema>

export const ChoicesSchema = v.pipe(
  v.array(ChoiceSchema),
  v.description('List of choices available for a question.'),
)

export type ChoicesSchema = v.InferOutput<typeof ChoicesSchema>

export const SelectedChoicesSchema = v.pipe(
  v.array(ChoiceIdSchema),
  v.description(
    '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
  ),
)

export type SelectedChoicesSchema = v.InferOutput<typeof SelectedChoicesSchema>

export const ChoiceStatusSchema = v.picklist(['SELECTED', 'NOT_APPLICABLE', 'UNSELECTED'])

export type ChoiceStatusSchema = v.InferOutput<typeof ChoiceStatusSchema>

export const ChoiceReasonSchema = v.picklist([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
])

export type ChoiceReasonSchema = v.InferOutput<typeof ChoiceReasonSchema>

export const ChoiceNotesSchema = v.pipe(v.string(), v.maxCodePoints(250))

export type ChoiceNotesSchema = v.InferOutput<typeof ChoiceNotesSchema>

export const ChoiceAnswerSchema = v.pipe(
  v.partial(
    v.object({
      ChoiceId: ChoiceIdSchema,
      Status: v.intersect([
        ChoiceStatusSchema,
        v.pipe(v.any(), v.description('The status of a choice.')),
      ]),
      Reason: v.intersect([
        ChoiceReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason why a choice is non-applicable to a question in your workload.',
          ),
        ),
      ]),
      Notes: v.intersect([
        ChoiceNotesSchema,
        v.pipe(v.any(), v.description('The notes associated with a choice.')),
      ]),
    }),
  ),
  v.description('A choice that has been answered on a question in your workload.'),
)

export type ChoiceAnswerSchema = v.InferOutput<typeof ChoiceAnswerSchema>

export const ChoiceAnswersSchema = v.array(ChoiceAnswerSchema)

export type ChoiceAnswersSchema = v.InferOutput<typeof ChoiceAnswersSchema>

export const IsApplicableSchema = v.pipe(
  v.boolean(),
  v.description('Defines whether this question is applicable to a lens review.'),
)

export type IsApplicableSchema = v.InferOutput<typeof IsApplicableSchema>

export const RiskSchema = v.pipe(
  v.picklist(['UNANSWERED', 'HIGH', 'MEDIUM', 'NONE', 'NOT_APPLICABLE']),
  v.description('The risk for a given workload, lens review, pillar, or question.'),
)

export type RiskSchema = v.InferOutput<typeof RiskSchema>

export const NotesSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2084)),
  v.description('The notes associated with the workload.'),
)

export type NotesSchema = v.InferOutput<typeof NotesSchema>

export const AnswerReasonSchema = v.picklist([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
])

export type AnswerReasonSchema = v.InferOutput<typeof AnswerReasonSchema>

export const AnswerSchema = v.pipe(
  v.partial(
    v.object({
      QuestionId: QuestionIdSchema,
      PillarId: PillarIdSchema,
      QuestionTitle: QuestionTitleSchema,
      QuestionDescription: QuestionDescriptionSchema,
      ImprovementPlanUrl: ImprovementPlanUrlSchema,
      HelpfulResourceUrl: HelpfulResourceUrlSchema,
      HelpfulResourceDisplayText: v.intersect([
        DisplayTextSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The helpful resource text to be displayed for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
          ),
        ),
      ]),
      Choices: ChoicesSchema,
      SelectedChoices: SelectedChoicesSchema,
      ChoiceAnswers: v.intersect([
        ChoiceAnswersSchema,
        v.pipe(
          v.any(),
          v.description('A list of selected choices to a question in your workload.'),
        ),
      ]),
      IsApplicable: IsApplicableSchema,
      Risk: RiskSchema,
      Notes: NotesSchema,
      Reason: v.intersect([
        AnswerReasonSchema,
        v.pipe(
          v.any(),
          v.description('The reason why the question is not applicable to your workload.'),
        ),
      ]),
    }),
  ),
  v.description('An answer of the question.'),
)

export type AnswerSchema = v.InferOutput<typeof AnswerSchema>

export const GetAnswerOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      MilestoneNumber: MilestoneNumberSchema,
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      Answer: AnswerSchema,
    }),
  ),
  v.description('Output of a get answer call.'),
)

export type GetAnswerOutputSchema = v.InferOutput<typeof GetAnswerOutputSchema>

export const MetricTypeSchema = v.literal('WORKLOAD')

export type MetricTypeSchema = v.InferOutput<typeof MetricTypeSchema>

export const CountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description('A non-negative integer that denotes how many.'),
)

export type CountSchema = v.InferOutput<typeof CountSchema>

export const RiskCountsSchema = v.pipe(
  v.record(v.string(), CountSchema),
  v.description('A map from risk names to the count of how many questions have that rating.'),
)

export type RiskCountsSchema = v.InferOutput<typeof RiskCountsSchema>

export const WorkloadNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
  v.description(
    '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
  ),
)

export type WorkloadNameSchema = v.InferOutput<typeof WorkloadNameSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The date and time recorded.'),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const BestPracticeSchema = v.pipe(
  v.partial(v.object({ ChoiceId: ChoiceIdSchema, ChoiceTitle: ChoiceTitleSchema })),
  v.description(
    'A best practice, or question choice, that has been identified as a risk in this question.',
  ),
)

export type BestPracticeSchema = v.InferOutput<typeof BestPracticeSchema>

export const BestPracticesSchema = v.array(BestPracticeSchema)

export type BestPracticesSchema = v.InferOutput<typeof BestPracticesSchema>

export const QuestionMetricSchema = v.pipe(
  v.partial(
    v.object({
      QuestionId: QuestionIdSchema,
      Risk: RiskSchema,
      BestPractices: v.intersect([
        BestPracticesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The best practices, or choices, that have been identified as contributing to risk in a question.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A metric for a particular question in the pillar. '),
)

export type QuestionMetricSchema = v.InferOutput<typeof QuestionMetricSchema>

export const QuestionMetricsSchema = v.array(QuestionMetricSchema)

export type QuestionMetricsSchema = v.InferOutput<typeof QuestionMetricsSchema>

export const PillarMetricSchema = v.pipe(
  v.partial(
    v.object({
      PillarId: PillarIdSchema,
      RiskCounts: RiskCountsSchema,
      Questions: v.intersect([
        QuestionMetricsSchema,
        v.pipe(
          v.any(),
          v.description('The questions that have been identified as risks in the pillar.'),
        ),
      ]),
    }),
  ),
  v.description('A metric for a particular pillar in a lens.'),
)

export type PillarMetricSchema = v.InferOutput<typeof PillarMetricSchema>

export const PillarMetricsSchema = v.array(PillarMetricSchema)

export type PillarMetricsSchema = v.InferOutput<typeof PillarMetricsSchema>

export const LensMetricSchema = v.pipe(
  v.partial(
    v.object({
      LensArn: v.intersect([LensArnSchema, v.pipe(v.any(), v.description('The lens ARN.'))]),
      Pillars: v.intersect([
        PillarMetricsSchema,
        v.pipe(v.any(), v.description('The metrics for the pillars in a lens.')),
      ]),
      RiskCounts: RiskCountsSchema,
    }),
  ),
  v.description('A metric for a particular lens in a workload.'),
)

export type LensMetricSchema = v.InferOutput<typeof LensMetricSchema>

export const LensMetricsSchema = v.array(LensMetricSchema)

export type LensMetricsSchema = v.InferOutput<typeof LensMetricsSchema>

export const LensesAppliedCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type LensesAppliedCountSchema = v.InferOutput<typeof LensesAppliedCountSchema>

export const ConsolidatedReportMetricSchema = v.pipe(
  v.partial(
    v.object({
      MetricType: v.intersect([
        MetricTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metric type of a metric in the consolidated report. Currently only WORKLOAD metric types are supported.',
          ),
        ),
      ]),
      RiskCounts: RiskCountsSchema,
      WorkloadId: WorkloadIdSchema,
      WorkloadName: WorkloadNameSchema,
      WorkloadArn: WorkloadArnSchema,
      UpdatedAt: TimestampSchema,
      Lenses: v.intersect([
        LensMetricsSchema,
        v.pipe(v.any(), v.description('The metrics for the lenses in the workload.')),
      ]),
      LensesAppliedCount: v.intersect([
        LensesAppliedCountSchema,
        v.pipe(v.any(), v.description('The total number of lenses applied to the workload.')),
      ]),
    }),
  ),
  v.description('A metric that contributes to the consolidated report.'),
)

export type ConsolidatedReportMetricSchema = v.InferOutput<typeof ConsolidatedReportMetricSchema>

export const ConsolidatedReportMetricsSchema = v.array(ConsolidatedReportMetricSchema)

export type ConsolidatedReportMetricsSchema = v.InferOutput<typeof ConsolidatedReportMetricsSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.description('The token to use to retrieve the next set of results.'),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const Base64StringSchema = v.pipe(
  v.string(),
  v.description(
    '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
  ),
)

export type Base64StringSchema = v.InferOutput<typeof Base64StringSchema>

export const GetConsolidatedReportOutputSchema = v.partial(
  v.object({
    Metrics: v.intersect([
      ConsolidatedReportMetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
        ),
      ),
    ]),
    NextToken: NextTokenSchema,
    Base64String: Base64StringSchema,
  }),
)

export type GetConsolidatedReportOutputSchema = v.InferOutput<
  typeof GetConsolidatedReportOutputSchema
>

export const LensNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description('The full name of the lens.'),
)

export type LensNameSchema = v.InferOutput<typeof LensNameSchema>

export const LensDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.description('The description of the lens.'),
)

export type LensDescriptionSchema = v.InferOutput<typeof LensDescriptionSchema>

export const LensOwnerSchema = v.string()

export type LensOwnerSchema = v.InferOutput<typeof LensOwnerSchema>

export const ShareInvitationIdSchema = v.pipe(v.string(), v.regex(/[0-9a-f]{32}/))

export type ShareInvitationIdSchema = v.InferOutput<typeof ShareInvitationIdSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMapSchema = v.InferOutput<typeof TagMapSchema>

export const LensSchema = v.pipe(
  v.partial(
    v.object({
      LensArn: v.intersect([LensArnSchema, v.pipe(v.any(), v.description('The ARN of a lens.'))]),
      LensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The version of a lens.')),
      ]),
      Name: LensNameSchema,
      Description: LensDescriptionSchema,
      Owner: v.intersect([
        LensOwnerSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the lens.')),
      ]),
      ShareInvitationId: v.intersect([
        ShareInvitationIdSchema,
        v.pipe(v.any(), v.description('The ID assigned to the share invitation.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags assigned to the lens.')),
      ]),
    }),
  ),
  v.description('A lens return object.'),
)

export type LensSchema = v.InferOutput<typeof LensSchema>

export const GetLensOutputSchema = v.partial(
  v.object({
    Lens: v.intersect([LensSchema, v.pipe(v.any(), v.description('A lens return object.'))]),
  }),
)

export type GetLensOutputSchema = v.InferOutput<typeof GetLensOutputSchema>

export const LensStatusSchema = v.picklist([
  'CURRENT',
  'NOT_CURRENT',
  'DEPRECATED',
  'DELETED',
  'UNSHARED',
])

export type LensStatusSchema = v.InferOutput<typeof LensStatusSchema>

export const PillarNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description('The name of the pillar.'),
)

export type PillarNameSchema = v.InferOutput<typeof PillarNameSchema>

export const PillarReviewSummarySchema = v.pipe(
  v.partial(
    v.object({
      PillarId: PillarIdSchema,
      PillarName: PillarNameSchema,
      Notes: NotesSchema,
      RiskCounts: RiskCountsSchema,
    }),
  ),
  v.description('A pillar review summary of a lens review.'),
)

export type PillarReviewSummarySchema = v.InferOutput<typeof PillarReviewSummarySchema>

export const PillarReviewSummariesSchema = v.pipe(
  v.array(PillarReviewSummarySchema),
  v.description('List of pillar review summaries of lens review in a workload.'),
)

export type PillarReviewSummariesSchema = v.InferOutput<typeof PillarReviewSummariesSchema>

export const LensReviewSchema = v.pipe(
  v.partial(
    v.object({
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      LensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The version of the lens.')),
      ]),
      LensName: LensNameSchema,
      LensStatus: v.intersect([
        LensStatusSchema,
        v.pipe(v.any(), v.description('The status of the lens.')),
      ]),
      PillarReviewSummaries: PillarReviewSummariesSchema,
      UpdatedAt: TimestampSchema,
      Notes: NotesSchema,
      RiskCounts: RiskCountsSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.description('A lens review of a question.'),
)

export type LensReviewSchema = v.InferOutput<typeof LensReviewSchema>

export const GetLensReviewOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      MilestoneNumber: MilestoneNumberSchema,
      LensReview: LensReviewSchema,
    }),
  ),
  v.description('Output of a get lens review call.'),
)

export type GetLensReviewOutputSchema = v.InferOutput<typeof GetLensReviewOutputSchema>

export const LensReviewReportSchema = v.pipe(
  v.partial(
    v.object({
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      Base64String: Base64StringSchema,
    }),
  ),
  v.description('A report of a lens review.'),
)

export type LensReviewReportSchema = v.InferOutput<typeof LensReviewReportSchema>

export const GetLensReviewReportOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      MilestoneNumber: MilestoneNumberSchema,
      LensReviewReport: LensReviewReportSchema,
    }),
  ),
  v.description('Output of a get lens review report call.'),
)

export type GetLensReviewReportOutputSchema = v.InferOutput<typeof GetLensReviewReportOutputSchema>

export const DifferenceStatusSchema = v.picklist(['UPDATED', 'NEW', 'DELETED'])

export type DifferenceStatusSchema = v.InferOutput<typeof DifferenceStatusSchema>

export const QuestionDifferenceSchema = v.pipe(
  v.partial(
    v.object({
      QuestionId: QuestionIdSchema,
      QuestionTitle: QuestionTitleSchema,
      DifferenceStatus: v.intersect([
        DifferenceStatusSchema,
        v.pipe(v.any(), v.description('Indicates the type of change to the question.')),
      ]),
    }),
  ),
  v.description('A question difference return object.'),
)

export type QuestionDifferenceSchema = v.InferOutput<typeof QuestionDifferenceSchema>

export const QuestionDifferencesSchema = v.array(QuestionDifferenceSchema)

export type QuestionDifferencesSchema = v.InferOutput<typeof QuestionDifferencesSchema>

export const PillarDifferenceSchema = v.pipe(
  v.partial(
    v.object({
      PillarId: PillarIdSchema,
      PillarName: PillarNameSchema,
      DifferenceStatus: v.intersect([
        DifferenceStatusSchema,
        v.pipe(v.any(), v.description('Indicates the type of change to the pillar.')),
      ]),
      QuestionDifferences: v.intersect([
        QuestionDifferencesSchema,
        v.pipe(v.any(), v.description('List of question differences.')),
      ]),
    }),
  ),
  v.description('A pillar difference return object.'),
)

export type PillarDifferenceSchema = v.InferOutput<typeof PillarDifferenceSchema>

export const PillarDifferencesSchema = v.array(PillarDifferenceSchema)

export type PillarDifferencesSchema = v.InferOutput<typeof PillarDifferencesSchema>

export const VersionDifferencesSchema = v.pipe(
  v.partial(
    v.object({
      PillarDifferences: v.intersect([
        PillarDifferencesSchema,
        v.pipe(
          v.any(),
          v.description('The differences between the base and latest versions of the lens.'),
        ),
      ]),
    }),
  ),
  v.description('The differences between the base and latest versions of the lens.'),
)

export type VersionDifferencesSchema = v.InferOutput<typeof VersionDifferencesSchema>

export const GetLensVersionDifferenceOutputSchema = v.partial(
  v.object({
    LensAlias: LensAliasSchema,
    LensArn: v.intersect([LensArnSchema, v.pipe(v.any(), v.description('The ARN for the lens.'))]),
    BaseLensVersion: v.intersect([
      LensVersionSchema,
      v.pipe(v.any(), v.description('The base version of the lens.')),
    ]),
    TargetLensVersion: v.intersect([
      LensVersionSchema,
      v.pipe(v.any(), v.description('The target lens version for the lens.')),
    ]),
    LatestLensVersion: v.intersect([
      LensVersionSchema,
      v.pipe(v.any(), v.description('The latest version of the lens.')),
    ]),
    VersionDifferences: VersionDifferencesSchema,
  }),
)

export type GetLensVersionDifferenceOutputSchema = v.InferOutput<
  typeof GetLensVersionDifferenceOutputSchema
>

export const MilestoneNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(100)),
  v.description(
    '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
  ),
)

export type MilestoneNameSchema = v.InferOutput<typeof MilestoneNameSchema>

export const WorkloadDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(250)),
  v.description('The description for the workload.'),
)

export type WorkloadDescriptionSchema = v.InferOutput<typeof WorkloadDescriptionSchema>

export const WorkloadEnvironmentSchema = v.pipe(
  v.picklist(['PRODUCTION', 'PREPRODUCTION']),
  v.description('The environment for the workload.'),
)

export type WorkloadEnvironmentSchema = v.InferOutput<typeof WorkloadEnvironmentSchema>

export const WorkloadAccountIdsSchema = v.pipe(
  v.pipe(v.array(AwsAccountIdSchema), v.maxLength(100)),
  v.description('The list of Amazon Web Services account IDs associated with the workload.'),
)

export type WorkloadAccountIdsSchema = v.InferOutput<typeof WorkloadAccountIdsSchema>

export const WorkloadAwsRegionsSchema = v.pipe(
  v.pipe(v.array(AwsRegionSchema), v.maxLength(50)),
  v.description(
    'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
  ),
)

export type WorkloadAwsRegionsSchema = v.InferOutput<typeof WorkloadAwsRegionsSchema>

export const WorkloadNonAwsRegionsSchema = v.pipe(
  v.pipe(v.array(WorkloadNonAwsRegionSchema), v.maxLength(5)),
  v.description(' The list of non-Amazon Web Services Regions associated with the workload.'),
)

export type WorkloadNonAwsRegionsSchema = v.InferOutput<typeof WorkloadNonAwsRegionsSchema>

export const WorkloadArchitecturalDesignSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/), v.maxCodePoints(2048)),
  v.description('The URL of the architectural design for the workload.'),
)

export type WorkloadArchitecturalDesignSchema = v.InferOutput<
  typeof WorkloadArchitecturalDesignSchema
>

export const WorkloadReviewOwnerSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
  v.description(
    'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
  ),
)

export type WorkloadReviewOwnerSchema = v.InferOutput<typeof WorkloadReviewOwnerSchema>

export const IsReviewOwnerUpdateAcknowledgedSchema = v.boolean()

export type IsReviewOwnerUpdateAcknowledgedSchema = v.InferOutput<
  typeof IsReviewOwnerUpdateAcknowledgedSchema
>

export const WorkloadIndustryTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.description(
    '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
  ),
)

export type WorkloadIndustryTypeSchema = v.InferOutput<typeof WorkloadIndustryTypeSchema>

export const WorkloadIndustrySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.description('The industry for the workload.'),
)

export type WorkloadIndustrySchema = v.InferOutput<typeof WorkloadIndustrySchema>

export const WorkloadImprovementStatusSchema = v.pipe(
  v.picklist(['NOT_APPLICABLE', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'RISK_ACKNOWLEDGED']),
  v.description('The improvement status for a workload.'),
)

export type WorkloadImprovementStatusSchema = v.InferOutput<typeof WorkloadImprovementStatusSchema>

export const WorkloadPillarPrioritiesSchema = v.pipe(
  v.array(PillarIdSchema),
  v.description(
    'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
  ),
)

export type WorkloadPillarPrioritiesSchema = v.InferOutput<typeof WorkloadPillarPrioritiesSchema>

export const WorkloadLensesSchema = v.pipe(
  v.array(LensAliasSchema),
  v.description(
    'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
  ),
)

export type WorkloadLensesSchema = v.InferOutput<typeof WorkloadLensesSchema>

export const WorkloadDiscoveryConfigSchema = v.pipe(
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
)

export type WorkloadDiscoveryConfigSchema = v.InferOutput<typeof WorkloadDiscoveryConfigSchema>

export const WorkloadApplicationsSchema = v.pipe(v.array(ApplicationArnSchema), v.maxLength(1))

export type WorkloadApplicationsSchema = v.InferOutput<typeof WorkloadApplicationsSchema>

export const WorkloadSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      WorkloadArn: WorkloadArnSchema,
      WorkloadName: WorkloadNameSchema,
      Description: WorkloadDescriptionSchema,
      Environment: WorkloadEnvironmentSchema,
      UpdatedAt: TimestampSchema,
      AccountIds: WorkloadAccountIdsSchema,
      AwsRegions: WorkloadAwsRegionsSchema,
      NonAwsRegions: WorkloadNonAwsRegionsSchema,
      ArchitecturalDesign: WorkloadArchitecturalDesignSchema,
      ReviewOwner: WorkloadReviewOwnerSchema,
      ReviewRestrictionDate: TimestampSchema,
      IsReviewOwnerUpdateAcknowledged: v.intersect([
        IsReviewOwnerUpdateAcknowledgedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
          ),
        ),
      ]),
      IndustryType: WorkloadIndustryTypeSchema,
      Industry: WorkloadIndustrySchema,
      Notes: NotesSchema,
      ImprovementStatus: WorkloadImprovementStatusSchema,
      RiskCounts: RiskCountsSchema,
      PillarPriorities: WorkloadPillarPrioritiesSchema,
      Lenses: WorkloadLensesSchema,
      Owner: AwsAccountIdSchema,
      ShareInvitationId: v.intersect([
        ShareInvitationIdSchema,
        v.pipe(v.any(), v.description('The ID assigned to the share invitation.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags associated with the workload.')),
      ]),
      DiscoveryConfig: v.intersect([
        WorkloadDiscoveryConfigSchema,
        v.pipe(v.any(), v.description('Discovery configuration associated to the workload.')),
      ]),
      Applications: v.intersect([
        WorkloadApplicationsSchema,
        v.pipe(
          v.any(),
          v.description('List of AppRegistry application ARNs associated to the workload.'),
        ),
      ]),
    }),
  ),
  v.description('A workload return object.'),
)

export type WorkloadSchema = v.InferOutput<typeof WorkloadSchema>

export const MilestoneSchema = v.pipe(
  v.partial(
    v.object({
      MilestoneNumber: MilestoneNumberSchema,
      MilestoneName: MilestoneNameSchema,
      RecordedAt: TimestampSchema,
      Workload: WorkloadSchema,
    }),
  ),
  v.description('A milestone return object.'),
)

export type MilestoneSchema = v.InferOutput<typeof MilestoneSchema>

export const GetMilestoneOutputSchema = v.pipe(
  v.partial(v.object({ WorkloadId: WorkloadIdSchema, Milestone: MilestoneSchema })),
  v.description('Output of a get milestone call.'),
)

export type GetMilestoneOutputSchema = v.InferOutput<typeof GetMilestoneOutputSchema>

export const GetWorkloadOutputSchema = v.pipe(
  v.partial(v.object({ Workload: WorkloadSchema })),
  v.description('Output of a get workload call.'),
)

export type GetWorkloadOutputSchema = v.InferOutput<typeof GetWorkloadOutputSchema>

export const ImportLensStatusSchema = v.picklist(['IN_PROGRESS', 'COMPLETE', 'ERROR'])

export type ImportLensStatusSchema = v.InferOutput<typeof ImportLensStatusSchema>

export const ImportLensOutputSchema = v.partial(
  v.object({
    LensArn: v.intersect([
      LensArnSchema,
      v.pipe(v.any(), v.description('The ARN for the lens that was created or updated.')),
    ]),
    Status: v.intersect([
      ImportLensStatusSchema,
      v.pipe(v.any(), v.description('The status of the imported lens.')),
    ]),
  }),
)

export type ImportLensOutputSchema = v.InferOutput<typeof ImportLensOutputSchema>

export const ChoiceAnswerSummarySchema = v.pipe(
  v.partial(
    v.object({
      ChoiceId: ChoiceIdSchema,
      Status: v.intersect([
        ChoiceStatusSchema,
        v.pipe(v.any(), v.description('The status of a choice.')),
      ]),
      Reason: v.intersect([
        ChoiceReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason why a choice is non-applicable to a question in your workload.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A choice summary that has been answered on a question in your workload.'),
)

export type ChoiceAnswerSummarySchema = v.InferOutput<typeof ChoiceAnswerSummarySchema>

export const ChoiceAnswerSummariesSchema = v.array(ChoiceAnswerSummarySchema)

export type ChoiceAnswerSummariesSchema = v.InferOutput<typeof ChoiceAnswerSummariesSchema>

export const AnswerSummarySchema = v.pipe(
  v.partial(
    v.object({
      QuestionId: QuestionIdSchema,
      PillarId: PillarIdSchema,
      QuestionTitle: QuestionTitleSchema,
      Choices: ChoicesSchema,
      SelectedChoices: SelectedChoicesSchema,
      ChoiceAnswerSummaries: v.intersect([
        ChoiceAnswerSummariesSchema,
        v.pipe(
          v.any(),
          v.description('A list of selected choices to a question in your workload.'),
        ),
      ]),
      IsApplicable: IsApplicableSchema,
      Risk: RiskSchema,
      Reason: v.intersect([
        AnswerReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason why a choice is non-applicable to a question in your workload.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An answer summary of a lens review in a workload.'),
)

export type AnswerSummarySchema = v.InferOutput<typeof AnswerSummarySchema>

export const AnswerSummariesSchema = v.pipe(
  v.array(AnswerSummarySchema),
  v.description('List of answer summaries of lens review in a workload.'),
)

export type AnswerSummariesSchema = v.InferOutput<typeof AnswerSummariesSchema>

export const ListAnswersOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      MilestoneNumber: MilestoneNumberSchema,
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      AnswerSummaries: AnswerSummariesSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.description('Output of a list answers call.'),
)

export type ListAnswersOutputSchema = v.InferOutput<typeof ListAnswersOutputSchema>

export const CheckIdSchema = v.string()

export type CheckIdSchema = v.InferOutput<typeof CheckIdSchema>

export const CheckNameSchema = v.string()

export type CheckNameSchema = v.InferOutput<typeof CheckNameSchema>

export const CheckDescriptionSchema = v.string()

export type CheckDescriptionSchema = v.InferOutput<typeof CheckDescriptionSchema>

export const CheckProviderSchema = v.literal('TRUSTED_ADVISOR')

export type CheckProviderSchema = v.InferOutput<typeof CheckProviderSchema>

export const CheckStatusSchema = v.picklist([
  'OKAY',
  'WARNING',
  'ERROR',
  'NOT_AVAILABLE',
  'FETCH_FAILED',
])

export type CheckStatusSchema = v.InferOutput<typeof CheckStatusSchema>

export const FlaggedResourcesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(9999),
)

export type FlaggedResourcesSchema = v.InferOutput<typeof FlaggedResourcesSchema>

export const CheckFailureReasonSchema = v.picklist([
  'ASSUME_ROLE_ERROR',
  'ACCESS_DENIED',
  'UNKNOWN_ERROR',
  'PREMIUM_SUPPORT_REQUIRED',
])

export type CheckFailureReasonSchema = v.InferOutput<typeof CheckFailureReasonSchema>

export const CheckDetailSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([CheckIdSchema, v.pipe(v.any(), v.description('Trusted Advisor check ID.'))]),
      Name: v.intersect([
        CheckNameSchema,
        v.pipe(v.any(), v.description('Trusted Advisor check name.')),
      ]),
      Description: v.intersect([
        CheckDescriptionSchema,
        v.pipe(v.any(), v.description('Trusted Advisor check description.')),
      ]),
      Provider: v.intersect([
        CheckProviderSchema,
        v.pipe(v.any(), v.description('Provider of the check related to the best practice.')),
      ]),
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('Well-Architected Lens ARN associated to the check.')),
      ]),
      PillarId: PillarIdSchema,
      QuestionId: QuestionIdSchema,
      ChoiceId: ChoiceIdSchema,
      Status: v.intersect([
        CheckStatusSchema,
        v.pipe(v.any(), v.description('Status associated to the check.')),
      ]),
      AccountId: AwsAccountIdSchema,
      FlaggedResources: v.intersect([
        FlaggedResourcesSchema,
        v.pipe(v.any(), v.description('Count of flagged resources associated to the check.')),
      ]),
      Reason: v.intersect([
        CheckFailureReasonSchema,
        v.pipe(v.any(), v.description('Reason associated to the check.')),
      ]),
      UpdatedAt: TimestampSchema,
    }),
  ),
  v.description(
    'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
  ),
)

export type CheckDetailSchema = v.InferOutput<typeof CheckDetailSchema>

export const CheckDetailsSchema = v.array(CheckDetailSchema)

export type CheckDetailsSchema = v.InferOutput<typeof CheckDetailsSchema>

export const ListCheckDetailsOutputSchema = v.partial(
  v.object({
    CheckDetails: v.intersect([
      CheckDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
        ),
      ),
    ]),
    NextToken: NextTokenSchema,
  }),
)

export type ListCheckDetailsOutputSchema = v.InferOutput<typeof ListCheckDetailsOutputSchema>

export const CheckStatusCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(101),
)

export type CheckStatusCountSchema = v.InferOutput<typeof CheckStatusCountSchema>

export const AccountSummarySchema = v.pipe(
  v.record(v.string(), CheckStatusCountSchema),
  v.description(
    'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
  ),
)

export type AccountSummarySchema = v.InferOutput<typeof AccountSummarySchema>

export const CheckSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([CheckIdSchema, v.pipe(v.any(), v.description('Trusted Advisor check ID.'))]),
      Name: v.intersect([
        CheckNameSchema,
        v.pipe(v.any(), v.description('Trusted Advisor check name.')),
      ]),
      Provider: v.intersect([
        CheckProviderSchema,
        v.pipe(v.any(), v.description('Provider of the check related to the best practice.')),
      ]),
      Description: v.intersect([
        CheckDescriptionSchema,
        v.pipe(v.any(), v.description('Trusted Advisor check description.')),
      ]),
      UpdatedAt: TimestampSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('Well-Architected Lens ARN associated to the check.')),
      ]),
      PillarId: PillarIdSchema,
      QuestionId: QuestionIdSchema,
      ChoiceId: ChoiceIdSchema,
      Status: v.intersect([
        CheckStatusSchema,
        v.pipe(v.any(), v.description('Status associated to the check.')),
      ]),
      AccountSummary: v.intersect([
        AccountSummarySchema,
        v.pipe(v.any(), v.description('Account summary associated to the check.')),
      ]),
    }),
  ),
  v.description('Trusted Advisor check summary.'),
)

export type CheckSummarySchema = v.InferOutput<typeof CheckSummarySchema>

export const CheckSummariesSchema = v.array(CheckSummarySchema)

export type CheckSummariesSchema = v.InferOutput<typeof CheckSummariesSchema>

export const ListCheckSummariesOutputSchema = v.partial(
  v.object({
    CheckSummaries: v.intersect([
      CheckSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of Trusted Advisor summaries related to the Well-Architected best practice.',
        ),
      ),
    ]),
    NextToken: NextTokenSchema,
  }),
)

export type ListCheckSummariesOutputSchema = v.InferOutput<typeof ListCheckSummariesOutputSchema>

export const ChoiceImprovementPlanSchema = v.pipe(
  v.partial(
    v.object({
      ChoiceId: ChoiceIdSchema,
      DisplayText: v.intersect([
        DisplayTextSchema,
        v.pipe(v.any(), v.description('The display text for the improvement plan.')),
      ]),
      ImprovementPlanUrl: ImprovementPlanUrlSchema,
    }),
  ),
  v.description('The choice level improvement plan.'),
)

export type ChoiceImprovementPlanSchema = v.InferOutput<typeof ChoiceImprovementPlanSchema>

export const ChoiceImprovementPlansSchema = v.array(ChoiceImprovementPlanSchema)

export type ChoiceImprovementPlansSchema = v.InferOutput<typeof ChoiceImprovementPlansSchema>

export const ImprovementSummarySchema = v.pipe(
  v.partial(
    v.object({
      QuestionId: QuestionIdSchema,
      PillarId: PillarIdSchema,
      QuestionTitle: QuestionTitleSchema,
      Risk: RiskSchema,
      ImprovementPlanUrl: ImprovementPlanUrlSchema,
      ImprovementPlans: v.intersect([
        ChoiceImprovementPlansSchema,
        v.pipe(v.any(), v.description('The improvement plan details.')),
      ]),
    }),
  ),
  v.description('An improvement summary of a lens review in a workload.'),
)

export type ImprovementSummarySchema = v.InferOutput<typeof ImprovementSummarySchema>

export const ImprovementSummariesSchema = v.pipe(
  v.array(ImprovementSummarySchema),
  v.description('List of improvement summaries of lens review in a workload.'),
)

export type ImprovementSummariesSchema = v.InferOutput<typeof ImprovementSummariesSchema>

export const ListLensReviewImprovementsOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      MilestoneNumber: MilestoneNumberSchema,
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      ImprovementSummaries: ImprovementSummariesSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.description('Output of a list lens review improvements call.'),
)

export type ListLensReviewImprovementsOutputSchema = v.InferOutput<
  typeof ListLensReviewImprovementsOutputSchema
>

export const LensReviewSummarySchema = v.pipe(
  v.partial(
    v.object({
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      LensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The version of the lens.')),
      ]),
      LensName: LensNameSchema,
      LensStatus: v.intersect([
        LensStatusSchema,
        v.pipe(v.any(), v.description('The status of the lens.')),
      ]),
      UpdatedAt: TimestampSchema,
      RiskCounts: RiskCountsSchema,
    }),
  ),
  v.description('A lens review summary of a workload.'),
)

export type LensReviewSummarySchema = v.InferOutput<typeof LensReviewSummarySchema>

export const LensReviewSummariesSchema = v.pipe(
  v.array(LensReviewSummarySchema),
  v.description('List of lens summaries of lens reviews of a workload.'),
)

export type LensReviewSummariesSchema = v.InferOutput<typeof LensReviewSummariesSchema>

export const ListLensReviewsOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      MilestoneNumber: MilestoneNumberSchema,
      LensReviewSummaries: LensReviewSummariesSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.description('Output of a list lens reviews call.'),
)

export type ListLensReviewsOutputSchema = v.InferOutput<typeof ListLensReviewsOutputSchema>

export const SharedWithSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
  v.description(
    'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
  ),
)

export type SharedWithSchema = v.InferOutput<typeof SharedWithSchema>

export const ShareStatusSchema = v.pipe(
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
)

export type ShareStatusSchema = v.InferOutput<typeof ShareStatusSchema>

export const StatusMessageSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type StatusMessageSchema = v.InferOutput<typeof StatusMessageSchema>

export const LensShareSummarySchema = v.pipe(
  v.partial(
    v.object({
      ShareId: ShareIdSchema,
      SharedWith: SharedWithSchema,
      Status: ShareStatusSchema,
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(v.any(), v.description('Optional message to compliment the Status field.')),
      ]),
    }),
  ),
  v.description('A lens share summary return object.'),
)

export type LensShareSummarySchema = v.InferOutput<typeof LensShareSummarySchema>

export const LensShareSummariesSchema = v.array(LensShareSummarySchema)

export type LensShareSummariesSchema = v.InferOutput<typeof LensShareSummariesSchema>

export const ListLensSharesOutputSchema = v.partial(
  v.object({
    LensShareSummaries: v.intersect([
      LensShareSummariesSchema,
      v.pipe(v.any(), v.description('A list of lens share summaries.')),
    ]),
    NextToken: NextTokenSchema,
  }),
)

export type ListLensSharesOutputSchema = v.InferOutput<typeof ListLensSharesOutputSchema>

export const LensTypeSchema = v.picklist(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF'])

export type LensTypeSchema = v.InferOutput<typeof LensTypeSchema>

export const LensSummarySchema = v.pipe(
  v.partial(
    v.object({
      LensArn: v.intersect([LensArnSchema, v.pipe(v.any(), v.description('The ARN of the lens.'))]),
      LensAlias: LensAliasSchema,
      LensName: LensNameSchema,
      LensType: v.intersect([
        LensTypeSchema,
        v.pipe(v.any(), v.description('The type of the lens.')),
      ]),
      Description: LensDescriptionSchema,
      CreatedAt: TimestampSchema,
      UpdatedAt: TimestampSchema,
      LensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The version of the lens.')),
      ]),
      Owner: AwsAccountIdSchema,
      LensStatus: v.intersect([
        LensStatusSchema,
        v.pipe(v.any(), v.description('The status of the lens.')),
      ]),
    }),
  ),
  v.description('A lens summary of a lens.'),
)

export type LensSummarySchema = v.InferOutput<typeof LensSummarySchema>

export const LensSummariesSchema = v.pipe(
  v.array(LensSummarySchema),
  v.description('List of lens summaries of available lenses.'),
)

export type LensSummariesSchema = v.InferOutput<typeof LensSummariesSchema>

export const ListLensesOutputSchema = v.pipe(
  v.partial(v.object({ LensSummaries: LensSummariesSchema, NextToken: NextTokenSchema })),
  v.description('Output of a list lenses call.'),
)

export type ListLensesOutputSchema = v.InferOutput<typeof ListLensesOutputSchema>

export const WorkloadSummarySchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      WorkloadArn: WorkloadArnSchema,
      WorkloadName: WorkloadNameSchema,
      Owner: AwsAccountIdSchema,
      UpdatedAt: TimestampSchema,
      Lenses: WorkloadLensesSchema,
      RiskCounts: RiskCountsSchema,
      ImprovementStatus: WorkloadImprovementStatusSchema,
    }),
  ),
  v.description('A workload summary return object.'),
)

export type WorkloadSummarySchema = v.InferOutput<typeof WorkloadSummarySchema>

export const MilestoneSummarySchema = v.pipe(
  v.partial(
    v.object({
      MilestoneNumber: MilestoneNumberSchema,
      MilestoneName: MilestoneNameSchema,
      RecordedAt: TimestampSchema,
      WorkloadSummary: WorkloadSummarySchema,
    }),
  ),
  v.description('A milestone summary return object.'),
)

export type MilestoneSummarySchema = v.InferOutput<typeof MilestoneSummarySchema>

export const MilestoneSummariesSchema = v.pipe(
  v.array(MilestoneSummarySchema),
  v.description('A list of milestone summaries.'),
)

export type MilestoneSummariesSchema = v.InferOutput<typeof MilestoneSummariesSchema>

export const ListMilestonesOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      MilestoneSummaries: MilestoneSummariesSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.description('Output of a list milestones call.'),
)

export type ListMilestonesOutputSchema = v.InferOutput<typeof ListMilestonesOutputSchema>

export const NotificationTypeSchema = v.picklist([
  'LENS_VERSION_UPGRADED',
  'LENS_VERSION_DEPRECATED',
])

export type NotificationTypeSchema = v.InferOutput<typeof NotificationTypeSchema>

export const LensUpgradeSummarySchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      WorkloadName: WorkloadNameSchema,
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      CurrentLensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The current version of the lens.')),
      ]),
      LatestLensVersion: v.intersect([
        LensVersionSchema,
        v.pipe(v.any(), v.description('The latest version of the lens.')),
      ]),
    }),
  ),
  v.description('Lens upgrade summary return object.'),
)

export type LensUpgradeSummarySchema = v.InferOutput<typeof LensUpgradeSummarySchema>

export const NotificationSummarySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        NotificationTypeSchema,
        v.pipe(v.any(), v.description('The type of notification.')),
      ]),
      LensUpgradeSummary: v.intersect([
        LensUpgradeSummarySchema,
        v.pipe(v.any(), v.description('Summary of lens upgrade.')),
      ]),
    }),
  ),
  v.description('A notification summary return object.'),
)

export type NotificationSummarySchema = v.InferOutput<typeof NotificationSummarySchema>

export const NotificationSummariesSchema = v.array(NotificationSummarySchema)

export type NotificationSummariesSchema = v.InferOutput<typeof NotificationSummariesSchema>

export const ListNotificationsOutputSchema = v.partial(
  v.object({
    NotificationSummaries: v.intersect([
      NotificationSummariesSchema,
      v.pipe(v.any(), v.description('List of lens notification summaries in a workload.')),
    ]),
    NextToken: NextTokenSchema,
  }),
)

export type ListNotificationsOutputSchema = v.InferOutput<typeof ListNotificationsOutputSchema>

export const PermissionTypeSchema = v.pipe(
  v.picklist(['READONLY', 'CONTRIBUTOR']),
  v.description('Permission granted on a workload share.'),
)

export type PermissionTypeSchema = v.InferOutput<typeof PermissionTypeSchema>

export const ShareResourceTypeSchema = v.picklist(['WORKLOAD', 'LENS'])

export type ShareResourceTypeSchema = v.InferOutput<typeof ShareResourceTypeSchema>

export const ShareInvitationSummarySchema = v.pipe(
  v.partial(
    v.object({
      ShareInvitationId: v.intersect([
        ShareInvitationIdSchema,
        v.pipe(v.any(), v.description('The ID assigned to the share invitation.')),
      ]),
      SharedBy: AwsAccountIdSchema,
      SharedWith: SharedWithSchema,
      PermissionType: PermissionTypeSchema,
      ShareResourceType: v.intersect([
        ShareResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type of the share invitation.')),
      ]),
      WorkloadName: WorkloadNameSchema,
      WorkloadId: WorkloadIdSchema,
      LensName: LensNameSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
    }),
  ),
  v.description('A share invitation summary return object.'),
)

export type ShareInvitationSummarySchema = v.InferOutput<typeof ShareInvitationSummarySchema>

export const ShareInvitationSummariesSchema = v.array(ShareInvitationSummarySchema)

export type ShareInvitationSummariesSchema = v.InferOutput<typeof ShareInvitationSummariesSchema>

export const ListShareInvitationsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ShareInvitationSummaries: v.intersect([
        ShareInvitationSummariesSchema,
        v.pipe(v.any(), v.description('List of share invitation summaries in a workload.')),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.description('Input for List Share Invitations'),
)

export type ListShareInvitationsOutputSchema = v.InferOutput<
  typeof ListShareInvitationsOutputSchema
>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
  }),
)

export type ListTagsForResourceOutputSchema = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const WorkloadShareSummarySchema = v.pipe(
  v.partial(
    v.object({
      ShareId: ShareIdSchema,
      SharedWith: SharedWithSchema,
      PermissionType: PermissionTypeSchema,
      Status: ShareStatusSchema,
      StatusMessage: v.intersect([
        StatusMessageSchema,
        v.pipe(v.any(), v.description('Optional message to compliment the Status field.')),
      ]),
    }),
  ),
  v.description('A workload share summary return object.'),
)

export type WorkloadShareSummarySchema = v.InferOutput<typeof WorkloadShareSummarySchema>

export const WorkloadShareSummariesSchema = v.pipe(
  v.array(WorkloadShareSummarySchema),
  v.description('A list of workload share summaries.'),
)

export type WorkloadShareSummariesSchema = v.InferOutput<typeof WorkloadShareSummariesSchema>

export const ListWorkloadSharesOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      WorkloadShareSummaries: WorkloadShareSummariesSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.description('Input for List Workload Share'),
)

export type ListWorkloadSharesOutputSchema = v.InferOutput<typeof ListWorkloadSharesOutputSchema>

export const WorkloadSummariesSchema = v.pipe(
  v.array(WorkloadSummarySchema),
  v.description('A list of workload summaries.'),
)

export type WorkloadSummariesSchema = v.InferOutput<typeof WorkloadSummariesSchema>

export const ListWorkloadsOutputSchema = v.pipe(
  v.partial(v.object({ WorkloadSummaries: WorkloadSummariesSchema, NextToken: NextTokenSchema })),
  v.description('Output of a list workloads call.'),
)

export type ListWorkloadsOutputSchema = v.InferOutput<typeof ListWorkloadsOutputSchema>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutputSchema = v.InferOutput<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutputSchema = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const UpdateAnswerOutputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadId: WorkloadIdSchema,
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
      Answer: AnswerSchema,
    }),
  ),
  v.description('Output of a update answer call.'),
)

export type UpdateAnswerOutputSchema = v.InferOutput<typeof UpdateAnswerOutputSchema>

export const ChoiceUpdateSchema = v.pipe(
  v.object({
    Status: v.intersect([
      ChoiceStatusSchema,
      v.pipe(v.any(), v.description('The status of a choice.')),
    ]),
    Reason: v.optional(
      v.intersect([
        ChoiceReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason why a choice is non-applicable to a question in your workload.',
          ),
        ),
      ]),
    ),
    Notes: v.optional(
      v.intersect([
        ChoiceNotesSchema,
        v.pipe(v.any(), v.description('The notes associated with a choice.')),
      ]),
    ),
  }),
  v.description('A list of choices to be updated.'),
)

export type ChoiceUpdateSchema = v.InferOutput<typeof ChoiceUpdateSchema>

export const UpdateLensReviewOutputSchema = v.pipe(
  v.partial(v.object({ WorkloadId: WorkloadIdSchema, LensReview: LensReviewSchema })),
  v.description('Output of a update lens review call.'),
)

export type UpdateLensReviewOutputSchema = v.InferOutput<typeof UpdateLensReviewOutputSchema>

export const ShareInvitationSchema = v.pipe(
  v.partial(
    v.object({
      ShareInvitationId: v.intersect([
        ShareInvitationIdSchema,
        v.pipe(v.any(), v.description('The ID assigned to the share invitation.')),
      ]),
      ShareResourceType: v.intersect([
        ShareResourceTypeSchema,
        v.pipe(v.any(), v.description('The resource type of the share invitation.')),
      ]),
      WorkloadId: WorkloadIdSchema,
      LensAlias: LensAliasSchema,
      LensArn: v.intersect([
        LensArnSchema,
        v.pipe(v.any(), v.description('The ARN for the lens.')),
      ]),
    }),
  ),
  v.description('The share invitation.'),
)

export type ShareInvitationSchema = v.InferOutput<typeof ShareInvitationSchema>

export const UpdateShareInvitationOutputSchema = v.partial(
  v.object({
    ShareInvitation: v.intersect([
      ShareInvitationSchema,
      v.pipe(v.any(), v.description('The updated workload or custom lens share invitation.')),
    ]),
  }),
)

export type UpdateShareInvitationOutputSchema = v.InferOutput<
  typeof UpdateShareInvitationOutputSchema
>

export const UpdateWorkloadOutputSchema = v.pipe(
  v.partial(v.object({ Workload: WorkloadSchema })),
  v.description('Output of an update workload call.'),
)

export type UpdateWorkloadOutputSchema = v.InferOutput<typeof UpdateWorkloadOutputSchema>

export const WorkloadShareSchema = v.pipe(
  v.partial(
    v.object({
      ShareId: ShareIdSchema,
      SharedBy: AwsAccountIdSchema,
      SharedWith: SharedWithSchema,
      PermissionType: PermissionTypeSchema,
      Status: ShareStatusSchema,
      WorkloadName: WorkloadNameSchema,
      WorkloadId: WorkloadIdSchema,
    }),
  ),
  v.description('A workload share return object.'),
)

export type WorkloadShareSchema = v.InferOutput<typeof WorkloadShareSchema>

export const UpdateWorkloadShareOutputSchema = v.pipe(
  v.partial(v.object({ WorkloadId: WorkloadIdSchema, WorkloadShare: WorkloadShareSchema })),
  v.description('Input for Update Workload Share'),
)

export type UpdateWorkloadShareOutputSchema = v.InferOutput<typeof UpdateWorkloadShareOutputSchema>

export const LensAliasesSchema = v.pipe(
  v.pipe(v.array(LensAliasSchema), v.minLength(1)),
  v.description(
    '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
  ),
)

export type LensAliasesSchema = v.InferOutput<typeof LensAliasesSchema>

export const AssociateLensesInputSchema = v.pipe(
  v.object({ LensAliases: LensAliasesSchema }),
  v.description('Input to associate lens reviews.'),
)

export type AssociateLensesInputSchema = v.InferOutput<typeof AssociateLensesInputSchema>

export const ChoiceUpdatesSchema = v.record(v.string(), ChoiceUpdateSchema)

export type ChoiceUpdatesSchema = v.InferOutput<typeof ChoiceUpdatesSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.description(
    '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
  ),
)

export type ClientRequestTokenSchema = v.InferOutput<typeof ClientRequestTokenSchema>

export const CreateLensShareInputSchema = v.object({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensShareInputSchema = v.InferOutput<typeof CreateLensShareInputSchema>

export const IsMajorVersionSchema = v.boolean()

export type IsMajorVersionSchema = v.InferOutput<typeof IsMajorVersionSchema>

export const CreateLensVersionInputSchema = v.object({
  LensVersion: v.intersect([
    LensVersionSchema,
    v.pipe(v.any(), v.description('The version of the lens being created.')),
  ]),
  IsMajorVersion: v.optional(
    v.intersect([
      IsMajorVersionSchema,
      v.pipe(v.any(), v.description('Set to true if this new major lens version.')),
    ]),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensVersionInputSchema = v.InferOutput<typeof CreateLensVersionInputSchema>

export const CreateMilestoneInputSchema = v.pipe(
  v.object({ MilestoneName: MilestoneNameSchema, ClientRequestToken: ClientRequestTokenSchema }),
  v.description('Input for milestone creation.'),
)

export type CreateMilestoneInputSchema = v.InferOutput<typeof CreateMilestoneInputSchema>

export const CreateWorkloadInputSchema = v.pipe(
  v.object({
    WorkloadName: WorkloadNameSchema,
    Description: WorkloadDescriptionSchema,
    Environment: WorkloadEnvironmentSchema,
    AccountIds: v.optional(WorkloadAccountIdsSchema),
    AwsRegions: v.optional(WorkloadAwsRegionsSchema),
    NonAwsRegions: v.optional(WorkloadNonAwsRegionsSchema),
    PillarPriorities: v.optional(WorkloadPillarPrioritiesSchema),
    ArchitecturalDesign: v.optional(WorkloadArchitecturalDesignSchema),
    ReviewOwner: v.optional(WorkloadReviewOwnerSchema),
    IndustryType: v.optional(WorkloadIndustryTypeSchema),
    Industry: v.optional(WorkloadIndustrySchema),
    Lenses: WorkloadLensesSchema,
    Notes: v.optional(NotesSchema),
    ClientRequestToken: ClientRequestTokenSchema,
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags to be associated with the workload.')),
      ]),
    ),
    DiscoveryConfig: v.optional(
      v.intersect([
        WorkloadDiscoveryConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Well-Architected discovery configuration settings associated to the workload.',
          ),
        ),
      ]),
    ),
    Applications: v.optional(
      v.intersect([
        WorkloadApplicationsSchema,
        v.pipe(
          v.any(),
          v.description('List of AppRegistry application ARNs associated to the workload.'),
        ),
      ]),
    ),
  }),
  v.description('Input for workload creation.'),
)

export type CreateWorkloadInputSchema = v.InferOutput<typeof CreateWorkloadInputSchema>

export const CreateWorkloadShareInputSchema = v.pipe(
  v.object({
    SharedWith: SharedWithSchema,
    PermissionType: PermissionTypeSchema,
    ClientRequestToken: ClientRequestTokenSchema,
  }),
  v.description('Input for Create Workload Share'),
)

export type CreateWorkloadShareInputSchema = v.InferOutput<typeof CreateWorkloadShareInputSchema>

export const LensStatusTypeSchema = v.picklist(['ALL', 'DRAFT', 'PUBLISHED'])

export type LensStatusTypeSchema = v.InferOutput<typeof LensStatusTypeSchema>

export const DeleteLensInputSchema = v.partial(v.object({}))

export type DeleteLensInputSchema = v.InferOutput<typeof DeleteLensInputSchema>

export const DeleteLensShareInputSchema = v.partial(v.object({}))

export type DeleteLensShareInputSchema = v.InferOutput<typeof DeleteLensShareInputSchema>

export const DeleteWorkloadInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input for workload deletion.'),
)

export type DeleteWorkloadInputSchema = v.InferOutput<typeof DeleteWorkloadInputSchema>

export const DeleteWorkloadShareInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input for Delete Workload Share'),
)

export type DeleteWorkloadShareInputSchema = v.InferOutput<typeof DeleteWorkloadShareInputSchema>

export const DisassociateLensesInputSchema = v.pipe(
  v.object({ LensAliases: LensAliasesSchema }),
  v.description('Input to disassociate lens reviews.'),
)

export type DisassociateLensesInputSchema = v.InferOutput<typeof DisassociateLensesInputSchema>

export const ExportLensInputSchema = v.partial(v.object({}))

export type ExportLensInputSchema = v.InferOutput<typeof ExportLensInputSchema>

export const GetAnswerInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to get answer.'),
)

export type GetAnswerInputSchema = v.InferOutput<typeof GetAnswerInputSchema>

export const ReportFormatSchema = v.picklist(['PDF', 'JSON'])

export type ReportFormatSchema = v.InferOutput<typeof ReportFormatSchema>

export const IncludeSharedResourcesSchema = v.boolean()

export type IncludeSharedResourcesSchema = v.InferOutput<typeof IncludeSharedResourcesSchema>

export const GetConsolidatedReportMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(15),
)

export type GetConsolidatedReportMaxResultsSchema = v.InferOutput<
  typeof GetConsolidatedReportMaxResultsSchema
>

export const GetConsolidatedReportInputSchema = v.partial(v.object({}))

export type GetConsolidatedReportInputSchema = v.InferOutput<
  typeof GetConsolidatedReportInputSchema
>

export const GetLensInputSchema = v.partial(v.object({}))

export type GetLensInputSchema = v.InferOutput<typeof GetLensInputSchema>

export const GetLensReviewInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to get lens review.'),
)

export type GetLensReviewInputSchema = v.InferOutput<typeof GetLensReviewInputSchema>

export const GetLensReviewReportInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to get lens review report.'),
)

export type GetLensReviewReportInputSchema = v.InferOutput<typeof GetLensReviewReportInputSchema>

export const GetLensVersionDifferenceInputSchema = v.partial(v.object({}))

export type GetLensVersionDifferenceInputSchema = v.InferOutput<
  typeof GetLensVersionDifferenceInputSchema
>

export const GetMilestoneInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to get a milestone.'),
)

export type GetMilestoneInputSchema = v.InferOutput<typeof GetMilestoneInputSchema>

export const GetWorkloadInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to get a workload.'),
)

export type GetWorkloadInputSchema = v.InferOutput<typeof GetWorkloadInputSchema>

export const ImportLensInputSchema = v.object({
  LensAlias: v.optional(LensAliasSchema),
  JSONString: v.intersect([
    LensJSONSchema,
    v.pipe(v.any(), v.description('The JSON representation of a lens.')),
  ]),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('Tags to associate to a lens.'))]),
  ),
})

export type ImportLensInputSchema = v.InferOutput<typeof ImportLensInputSchema>

export const LensNamePrefixSchema = v.pipe(v.string(), v.maxCodePoints(100))

export type LensNamePrefixSchema = v.InferOutput<typeof LensNamePrefixSchema>

export const ListAnswersMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ListAnswersMaxResultsSchema = v.InferOutput<typeof ListAnswersMaxResultsSchema>

export const ListAnswersInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to list answers.'),
)

export type ListAnswersInputSchema = v.InferOutput<typeof ListAnswersInputSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.description('The maximum number of results to return for this request.'),
)

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListCheckDetailsInputSchema = v.object({
  NextToken: v.optional(NextTokenSchema),
  MaxResults: v.optional(MaxResultsSchema),
  LensArn: v.intersect([
    LensArnSchema,
    v.pipe(v.any(), v.description('Well-Architected Lens ARN.')),
  ]),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckDetailsInputSchema = v.InferOutput<typeof ListCheckDetailsInputSchema>

export const ListCheckSummariesInputSchema = v.object({
  NextToken: v.optional(NextTokenSchema),
  MaxResults: v.optional(MaxResultsSchema),
  LensArn: v.intersect([
    LensArnSchema,
    v.pipe(v.any(), v.description('Well-Architected Lens ARN.')),
  ]),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckSummariesInputSchema = v.InferOutput<typeof ListCheckSummariesInputSchema>

export const ListLensReviewImprovementsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListLensReviewImprovementsMaxResultsSchema = v.InferOutput<
  typeof ListLensReviewImprovementsMaxResultsSchema
>

export const ListLensReviewImprovementsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to list lens review improvements.'),
)

export type ListLensReviewImprovementsInputSchema = v.InferOutput<
  typeof ListLensReviewImprovementsInputSchema
>

export const ListLensReviewsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to list lens reviews.'),
)

export type ListLensReviewsInputSchema = v.InferOutput<typeof ListLensReviewsInputSchema>

export const SharedWithPrefixSchema = v.pipe(v.string(), v.maxCodePoints(100))

export type SharedWithPrefixSchema = v.InferOutput<typeof SharedWithPrefixSchema>

export const ListWorkloadSharesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ListWorkloadSharesMaxResultsSchema = v.InferOutput<
  typeof ListWorkloadSharesMaxResultsSchema
>

export const ListLensSharesInputSchema = v.partial(v.object({}))

export type ListLensSharesInputSchema = v.InferOutput<typeof ListLensSharesInputSchema>

export const ListLensesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input to list lenses.'),
)

export type ListLensesInputSchema = v.InferOutput<typeof ListLensesInputSchema>

export const ListMilestonesInputSchema = v.pipe(
  v.partial(v.object({ NextToken: NextTokenSchema, MaxResults: MaxResultsSchema })),
  v.description('Input to list all milestones for a workload.'),
)

export type ListMilestonesInputSchema = v.InferOutput<typeof ListMilestonesInputSchema>

export const ListNotificationsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ListNotificationsMaxResultsSchema = v.InferOutput<
  typeof ListNotificationsMaxResultsSchema
>

export const ListNotificationsInputSchema = v.partial(
  v.object({
    WorkloadId: WorkloadIdSchema,
    NextToken: NextTokenSchema,
    MaxResults: v.intersect([
      ListNotificationsMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return for this request.')),
    ]),
  }),
)

export type ListNotificationsInputSchema = v.InferOutput<typeof ListNotificationsInputSchema>

export const WorkloadNamePrefixSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.description(
    'An optional string added to the beginning of each workload name returned in the results.',
  ),
)

export type WorkloadNamePrefixSchema = v.InferOutput<typeof WorkloadNamePrefixSchema>

export const ListShareInvitationsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ListShareInvitationsMaxResultsSchema = v.InferOutput<
  typeof ListShareInvitationsMaxResultsSchema
>

export const ListShareInvitationsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input for List Share Invitations'),
)

export type ListShareInvitationsInputSchema = v.InferOutput<typeof ListShareInvitationsInputSchema>

export const ListTagsForResourceInputSchema = v.partial(v.object({}))

export type ListTagsForResourceInputSchema = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ListWorkloadSharesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Input for List Workload Share'),
)

export type ListWorkloadSharesInputSchema = v.InferOutput<typeof ListWorkloadSharesInputSchema>

export const ListWorkloadsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type ListWorkloadsMaxResultsSchema = v.InferOutput<typeof ListWorkloadsMaxResultsSchema>

export const ListWorkloadsInputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadNamePrefix: WorkloadNamePrefixSchema,
      NextToken: NextTokenSchema,
      MaxResults: v.intersect([
        ListWorkloadsMaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return for this request.')),
      ]),
    }),
  ),
  v.description('Input to list all workloads.'),
)

export type ListWorkloadsInputSchema = v.InferOutput<typeof ListWorkloadsInputSchema>

export const OrganizationSharingStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type OrganizationSharingStatusSchema = v.InferOutput<typeof OrganizationSharingStatusSchema>

export const PillarNotesSchema = v.pipe(
  v.record(v.string(), NotesSchema),
  v.description('List of pillar notes of a lens review in a workload.'),
)

export type PillarNotesSchema = v.InferOutput<typeof PillarNotesSchema>

export const ShareInvitationActionSchema = v.pipe(
  v.picklist(['ACCEPT', 'REJECT']),
  v.description('Share invitation action taken by contributor.'),
)

export type ShareInvitationActionSchema = v.InferOutput<typeof ShareInvitationActionSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceInputSchema = v.object({
  Tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
})

export type TagResourceInputSchema = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = v.partial(v.object({}))

export type UntagResourceInputSchema = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateAnswerInputSchema = v.pipe(
  v.partial(
    v.object({
      SelectedChoices: SelectedChoicesSchema,
      ChoiceUpdates: v.intersect([
        ChoiceUpdatesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
          ),
        ),
      ]),
      Notes: NotesSchema,
      IsApplicable: IsApplicableSchema,
      Reason: v.intersect([
        AnswerReasonSchema,
        v.pipe(
          v.any(),
          v.description('The reason why a question is not applicable to your workload.'),
        ),
      ]),
    }),
  ),
  v.description('Input to update answer.'),
)

export type UpdateAnswerInputSchema = v.InferOutput<typeof UpdateAnswerInputSchema>

export const UpdateGlobalSettingsInputSchema = v.partial(
  v.object({
    OrganizationSharingStatus: v.intersect([
      OrganizationSharingStatusSchema,
      v.pipe(v.any(), v.description('The status of organization sharing settings.')),
    ]),
  }),
)

export type UpdateGlobalSettingsInputSchema = v.InferOutput<typeof UpdateGlobalSettingsInputSchema>

export const UpdateLensReviewInputSchema = v.pipe(
  v.partial(v.object({ LensNotes: NotesSchema, PillarNotes: PillarNotesSchema })),
  v.description('Input for update lens review.'),
)

export type UpdateLensReviewInputSchema = v.InferOutput<typeof UpdateLensReviewInputSchema>

export const UpdateShareInvitationInputSchema = v.pipe(
  v.object({ ShareInvitationAction: ShareInvitationActionSchema }),
  v.description('Input for Update Share Invitation'),
)

export type UpdateShareInvitationInputSchema = v.InferOutput<
  typeof UpdateShareInvitationInputSchema
>

export const UpdateWorkloadInputSchema = v.pipe(
  v.partial(
    v.object({
      WorkloadName: WorkloadNameSchema,
      Description: WorkloadDescriptionSchema,
      Environment: WorkloadEnvironmentSchema,
      AccountIds: WorkloadAccountIdsSchema,
      AwsRegions: WorkloadAwsRegionsSchema,
      NonAwsRegions: WorkloadNonAwsRegionsSchema,
      PillarPriorities: WorkloadPillarPrioritiesSchema,
      ArchitecturalDesign: WorkloadArchitecturalDesignSchema,
      ReviewOwner: WorkloadReviewOwnerSchema,
      IsReviewOwnerUpdateAcknowledged: v.intersect([
        IsReviewOwnerUpdateAcknowledgedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
          ),
        ),
      ]),
      IndustryType: WorkloadIndustryTypeSchema,
      Industry: WorkloadIndustrySchema,
      Notes: NotesSchema,
      ImprovementStatus: WorkloadImprovementStatusSchema,
      DiscoveryConfig: v.intersect([
        WorkloadDiscoveryConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Well-Architected discovery configuration settings to associate to the workload.',
          ),
        ),
      ]),
      Applications: v.intersect([
        WorkloadApplicationsSchema,
        v.pipe(
          v.any(),
          v.description('List of AppRegistry application ARNs to associate to the workload.'),
        ),
      ]),
    }),
  ),
  v.description('Input to update a workload.'),
)

export type UpdateWorkloadInputSchema = v.InferOutput<typeof UpdateWorkloadInputSchema>

export const UpdateWorkloadShareInputSchema = v.pipe(
  v.object({ PermissionType: PermissionTypeSchema }),
  v.description('Input for Update Workload Share'),
)

export type UpdateWorkloadShareInputSchema = v.InferOutput<typeof UpdateWorkloadShareInputSchema>

export const UpgradeLensReviewInputSchema = v.object({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: v.optional(ClientRequestTokenSchema),
})

export type UpgradeLensReviewInputSchema = v.InferOutput<typeof UpgradeLensReviewInputSchema>
