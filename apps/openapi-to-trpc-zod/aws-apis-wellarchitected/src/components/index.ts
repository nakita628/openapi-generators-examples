import * as z from 'zod'

export const LensAliasSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description:
      '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
  })

export type LensAliasSchema = z.infer<typeof LensAliasSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ShareIdSchema = z
  .string()
  .regex(/[0-9a-f]{32}/)
  .meta({ description: 'The ID associated with the workload share.' })

export type ShareIdSchema = z.infer<typeof ShareIdSchema>

export const CreateLensShareOutputSchema = z.object({ ShareId: ShareIdSchema.exactOptional() })

export type CreateLensShareOutputSchema = z.infer<typeof CreateLensShareOutputSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededExceptionSchema = z.infer<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LensArnSchema = z.string()

export type LensArnSchema = z.infer<typeof LensArnSchema>

export const LensVersionSchema = z.string().min(1).max(32)

export type LensVersionSchema = z.infer<typeof LensVersionSchema>

export const CreateLensVersionOutputSchema = z.object({
  LensArn: z
    .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
    .exactOptional(),
  LensVersion: z
    .intersection(LensVersionSchema, z.any().meta({ description: 'The version of the lens.' }))
    .exactOptional(),
})

export type CreateLensVersionOutputSchema = z.infer<typeof CreateLensVersionOutputSchema>

export const WorkloadIdSchema = z
  .string()
  .regex(/[0-9a-f]{32}/)
  .meta({
    description:
      'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
  })

export type WorkloadIdSchema = z.infer<typeof WorkloadIdSchema>

export const MilestoneNumberSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({
    description:
      '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
  })

export type MilestoneNumberSchema = z.infer<typeof MilestoneNumberSchema>

export const CreateMilestoneOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
  })
  .meta({ description: 'Output of a create milestone call.' })

export type CreateMilestoneOutputSchema = z.infer<typeof CreateMilestoneOutputSchema>

export const WorkloadArnSchema = z.string().meta({ description: 'The ARN for the workload.' })

export type WorkloadArnSchema = z.infer<typeof WorkloadArnSchema>

export const CreateWorkloadOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    WorkloadArn: WorkloadArnSchema.exactOptional(),
  })
  .meta({ description: 'Output of a create workload call.' })

export type CreateWorkloadOutputSchema = z.infer<typeof CreateWorkloadOutputSchema>

export const AwsAccountIdSchema = z
  .string()
  .regex(/[0-9]{12}/)
  .meta({ description: 'An Amazon Web Services account ID.' })

export type AwsAccountIdSchema = z.infer<typeof AwsAccountIdSchema>

export const AwsRegionSchema = z
  .string()
  .max(100)
  .meta({
    description:
      'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
  })

export type AwsRegionSchema = z.infer<typeof AwsRegionSchema>

export const WorkloadNonAwsRegionSchema = z.string().min(3).max(25)

export type WorkloadNonAwsRegionSchema = z.infer<typeof WorkloadNonAwsRegionSchema>

export const PillarIdSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({
    description:
      '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
  })

export type PillarIdSchema = z.infer<typeof PillarIdSchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TrustedAdvisorIntegrationStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type TrustedAdvisorIntegrationStatusSchema = z.infer<
  typeof TrustedAdvisorIntegrationStatusSchema
>

export const ApplicationArnSchema = z
  .string()
  .regex(/arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/)
  .max(2084)

export type ApplicationArnSchema = z.infer<typeof ApplicationArnSchema>

export const CreateWorkloadShareOutputSchema = z
  .object({ WorkloadId: WorkloadIdSchema.exactOptional(), ShareId: ShareIdSchema.exactOptional() })
  .meta({ description: 'Input for Create Workload Share' })

export type CreateWorkloadShareOutputSchema = z.infer<typeof CreateWorkloadShareOutputSchema>

export const LensJSONSchema = z.string().min(2).max(500000)

export type LensJSONSchema = z.infer<typeof LensJSONSchema>

export const ExportLensOutputSchema = z.object({
  LensJSON: z
    .intersection(
      LensJSONSchema,
      z.any().meta({ description: 'The JSON representation of a lens.' }),
    )
    .exactOptional(),
})

export type ExportLensOutputSchema = z.infer<typeof ExportLensOutputSchema>

export const QuestionIdSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ description: 'The ID of the question.' })

export type QuestionIdSchema = z.infer<typeof QuestionIdSchema>

export const QuestionTitleSchema = z
  .string()
  .min(1)
  .max(512)
  .meta({ description: 'The title of the question.' })

export type QuestionTitleSchema = z.infer<typeof QuestionTitleSchema>

export const QuestionDescriptionSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ description: 'The description of the question.' })

export type QuestionDescriptionSchema = z.infer<typeof QuestionDescriptionSchema>

export const ImprovementPlanUrlSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({
    description:
      '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
  })

export type ImprovementPlanUrlSchema = z.infer<typeof ImprovementPlanUrlSchema>

export const HelpfulResourceUrlSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({
    description:
      '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
  })

export type HelpfulResourceUrlSchema = z.infer<typeof HelpfulResourceUrlSchema>

export const DisplayTextSchema = z.string().min(1).max(64)

export type DisplayTextSchema = z.infer<typeof DisplayTextSchema>

export const ChoiceIdSchema = z.string().min(1).max(64).meta({ description: 'The ID of a choice.' })

export type ChoiceIdSchema = z.infer<typeof ChoiceIdSchema>

export const ChoiceTitleSchema = z
  .string()
  .min(1)
  .max(512)
  .meta({ description: 'The title of a choice.' })

export type ChoiceTitleSchema = z.infer<typeof ChoiceTitleSchema>

export const ChoiceDescriptionSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ description: 'The description of a choice.' })

export type ChoiceDescriptionSchema = z.infer<typeof ChoiceDescriptionSchema>

export const ChoiceContentDisplayTextSchema = z.string().min(1).max(1024)

export type ChoiceContentDisplayTextSchema = z.infer<typeof ChoiceContentDisplayTextSchema>

export const ChoiceContentUrlSchema = z.string().min(1).max(1024)

export type ChoiceContentUrlSchema = z.infer<typeof ChoiceContentUrlSchema>

export const ChoiceContentSchema = z
  .object({
    DisplayText: z
      .intersection(
        ChoiceContentDisplayTextSchema,
        z.any().meta({ description: 'The display text for the choice content.' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        ChoiceContentUrlSchema,
        z.any().meta({ description: 'The URL for the choice content.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The choice content.' })

export type ChoiceContentSchema = z.infer<typeof ChoiceContentSchema>

export const AdditionalResourceTypeSchema = z.enum(['HELPFUL_RESOURCE', 'IMPROVEMENT_PLAN'])

export type AdditionalResourceTypeSchema = z.infer<typeof AdditionalResourceTypeSchema>

export const UrlsSchema = z.array(ChoiceContentSchema)

export type UrlsSchema = z.infer<typeof UrlsSchema>

export const AdditionalResourcesSchema = z
  .object({
    Type: z
      .intersection(
        AdditionalResourceTypeSchema,
        z.any().meta({ description: 'Type of additional resource for a custom lens.' }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        UrlsSchema,
        z
          .any()
          .meta({
            description:
              'The URLs for additional resources, either helpful resources or improvement plans, for a custom lens. Up to five additional URLs can be specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
  })

export type AdditionalResourcesSchema = z.infer<typeof AdditionalResourcesSchema>

export const AdditionalResourcesListSchema = z.array(AdditionalResourcesSchema)

export type AdditionalResourcesListSchema = z.infer<typeof AdditionalResourcesListSchema>

export const ChoiceSchema = z
  .object({
    ChoiceId: ChoiceIdSchema.exactOptional(),
    Title: ChoiceTitleSchema.exactOptional(),
    Description: ChoiceDescriptionSchema.exactOptional(),
    HelpfulResource: z
      .intersection(
        ChoiceContentSchema,
        z
          .any()
          .meta({
            description:
              '<p>The helpful resource (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one helpful resource.</p>',
          }),
      )
      .exactOptional(),
    ImprovementPlan: z
      .intersection(
        ChoiceContentSchema,
        z
          .any()
          .meta({
            description:
              '<p>The improvement plan (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one improvement plan.</p>',
          }),
      )
      .exactOptional(),
    AdditionalResources: z
      .intersection(
        AdditionalResourcesListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The additional resources for a choice in a custom lens.</p> <p>A choice can have up to two additional resources: one of type <code>HELPFUL_RESOURCE</code>, one of type <code>IMPROVEMENT_PLAN</code>, or both.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A choice available to answer question.' })

export type ChoiceSchema = z.infer<typeof ChoiceSchema>

export const ChoicesSchema = z
  .array(ChoiceSchema)
  .meta({ description: 'List of choices available for a question.' })

export type ChoicesSchema = z.infer<typeof ChoicesSchema>

export const SelectedChoicesSchema = z
  .array(ChoiceIdSchema)
  .meta({
    description:
      '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
  })

export type SelectedChoicesSchema = z.infer<typeof SelectedChoicesSchema>

export const ChoiceStatusSchema = z.enum(['SELECTED', 'NOT_APPLICABLE', 'UNSELECTED'])

export type ChoiceStatusSchema = z.infer<typeof ChoiceStatusSchema>

export const ChoiceReasonSchema = z.enum([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
])

export type ChoiceReasonSchema = z.infer<typeof ChoiceReasonSchema>

export const ChoiceNotesSchema = z.string().max(250)

export type ChoiceNotesSchema = z.infer<typeof ChoiceNotesSchema>

export const ChoiceAnswerSchema = z
  .object({
    ChoiceId: ChoiceIdSchema.exactOptional(),
    Status: z
      .intersection(ChoiceStatusSchema, z.any().meta({ description: 'The status of a choice.' }))
      .exactOptional(),
    Reason: z
      .intersection(
        ChoiceReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason why a choice is non-applicable to a question in your workload.',
          }),
      )
      .exactOptional(),
    Notes: z
      .intersection(
        ChoiceNotesSchema,
        z.any().meta({ description: 'The notes associated with a choice.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A choice that has been answered on a question in your workload.' })

export type ChoiceAnswerSchema = z.infer<typeof ChoiceAnswerSchema>

export const ChoiceAnswersSchema = z.array(ChoiceAnswerSchema)

export type ChoiceAnswersSchema = z.infer<typeof ChoiceAnswersSchema>

export const IsApplicableSchema = z
  .boolean()
  .meta({ description: 'Defines whether this question is applicable to a lens review.' })

export type IsApplicableSchema = z.infer<typeof IsApplicableSchema>

export const RiskSchema = z
  .enum(['UNANSWERED', 'HIGH', 'MEDIUM', 'NONE', 'NOT_APPLICABLE'])
  .meta({ description: 'The risk for a given workload, lens review, pillar, or question.' })

export type RiskSchema = z.infer<typeof RiskSchema>

export const NotesSchema = z
  .string()
  .max(2084)
  .meta({ description: 'The notes associated with the workload.' })

export type NotesSchema = z.infer<typeof NotesSchema>

export const AnswerReasonSchema = z.enum([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
])

export type AnswerReasonSchema = z.infer<typeof AnswerReasonSchema>

export const AnswerSchema = z
  .object({
    QuestionId: QuestionIdSchema.exactOptional(),
    PillarId: PillarIdSchema.exactOptional(),
    QuestionTitle: QuestionTitleSchema.exactOptional(),
    QuestionDescription: QuestionDescriptionSchema.exactOptional(),
    ImprovementPlanUrl: ImprovementPlanUrlSchema.exactOptional(),
    HelpfulResourceUrl: HelpfulResourceUrlSchema.exactOptional(),
    HelpfulResourceDisplayText: z
      .intersection(
        DisplayTextSchema,
        z
          .any()
          .meta({
            description:
              '<p>The helpful resource text to be displayed for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
          }),
      )
      .exactOptional(),
    Choices: ChoicesSchema.exactOptional(),
    SelectedChoices: SelectedChoicesSchema.exactOptional(),
    ChoiceAnswers: z
      .intersection(
        ChoiceAnswersSchema,
        z.any().meta({ description: 'A list of selected choices to a question in your workload.' }),
      )
      .exactOptional(),
    IsApplicable: IsApplicableSchema.exactOptional(),
    Risk: RiskSchema.exactOptional(),
    Notes: NotesSchema.exactOptional(),
    Reason: z
      .intersection(
        AnswerReasonSchema,
        z
          .any()
          .meta({ description: 'The reason why the question is not applicable to your workload.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An answer of the question.' })

export type AnswerSchema = z.infer<typeof AnswerSchema>

export const GetAnswerOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
    Answer: AnswerSchema.exactOptional(),
  })
  .meta({ description: 'Output of a get answer call.' })

export type GetAnswerOutputSchema = z.infer<typeof GetAnswerOutputSchema>

export const MetricTypeSchema = z.literal('WORKLOAD')

export type MetricTypeSchema = z.infer<typeof MetricTypeSchema>

export const CountSchema = z
  .int()
  .min(0)
  .meta({ description: 'A non-negative integer that denotes how many.' })

export type CountSchema = z.infer<typeof CountSchema>

export const RiskCountsSchema = z
  .record(z.string(), CountSchema)
  .meta({
    description: 'A map from risk names to the count of how many questions have that rating.',
  })

export type RiskCountsSchema = z.infer<typeof RiskCountsSchema>

export const WorkloadNameSchema = z
  .string()
  .min(3)
  .max(100)
  .meta({
    description:
      '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
  })

export type WorkloadNameSchema = z.infer<typeof WorkloadNameSchema>

export const TimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'The date and time recorded.' })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const BestPracticeSchema = z
  .object({
    ChoiceId: ChoiceIdSchema.exactOptional(),
    ChoiceTitle: ChoiceTitleSchema.exactOptional(),
  })
  .meta({
    description:
      'A best practice, or question choice, that has been identified as a risk in this question.',
  })

export type BestPracticeSchema = z.infer<typeof BestPracticeSchema>

export const BestPracticesSchema = z.array(BestPracticeSchema)

export type BestPracticesSchema = z.infer<typeof BestPracticesSchema>

export const QuestionMetricSchema = z
  .object({
    QuestionId: QuestionIdSchema.exactOptional(),
    Risk: RiskSchema.exactOptional(),
    BestPractices: z
      .intersection(
        BestPracticesSchema,
        z
          .any()
          .meta({
            description:
              'The best practices, or choices, that have been identified as contributing to risk in a question.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A metric for a particular question in the pillar. ' })

export type QuestionMetricSchema = z.infer<typeof QuestionMetricSchema>

export const QuestionMetricsSchema = z.array(QuestionMetricSchema)

export type QuestionMetricsSchema = z.infer<typeof QuestionMetricsSchema>

export const PillarMetricSchema = z
  .object({
    PillarId: PillarIdSchema.exactOptional(),
    RiskCounts: RiskCountsSchema.exactOptional(),
    Questions: z
      .intersection(
        QuestionMetricsSchema,
        z
          .any()
          .meta({ description: 'The questions that have been identified as risks in the pillar.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A metric for a particular pillar in a lens.' })

export type PillarMetricSchema = z.infer<typeof PillarMetricSchema>

export const PillarMetricsSchema = z.array(PillarMetricSchema)

export type PillarMetricsSchema = z.infer<typeof PillarMetricsSchema>

export const LensMetricSchema = z
  .object({
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The lens ARN.' }))
      .exactOptional(),
    Pillars: z
      .intersection(
        PillarMetricsSchema,
        z.any().meta({ description: 'The metrics for the pillars in a lens.' }),
      )
      .exactOptional(),
    RiskCounts: RiskCountsSchema.exactOptional(),
  })
  .meta({ description: 'A metric for a particular lens in a workload.' })

export type LensMetricSchema = z.infer<typeof LensMetricSchema>

export const LensMetricsSchema = z.array(LensMetricSchema)

export type LensMetricsSchema = z.infer<typeof LensMetricsSchema>

export const LensesAppliedCountSchema = z.int().min(0)

export type LensesAppliedCountSchema = z.infer<typeof LensesAppliedCountSchema>

export const ConsolidatedReportMetricSchema = z
  .object({
    MetricType: z
      .intersection(
        MetricTypeSchema,
        z
          .any()
          .meta({
            description:
              'The metric type of a metric in the consolidated report. Currently only WORKLOAD metric types are supported.',
          }),
      )
      .exactOptional(),
    RiskCounts: RiskCountsSchema.exactOptional(),
    WorkloadId: WorkloadIdSchema.exactOptional(),
    WorkloadName: WorkloadNameSchema.exactOptional(),
    WorkloadArn: WorkloadArnSchema.exactOptional(),
    UpdatedAt: TimestampSchema.exactOptional(),
    Lenses: z
      .intersection(
        LensMetricsSchema,
        z.any().meta({ description: 'The metrics for the lenses in the workload.' }),
      )
      .exactOptional(),
    LensesAppliedCount: z
      .intersection(
        LensesAppliedCountSchema,
        z.any().meta({ description: 'The total number of lenses applied to the workload.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A metric that contributes to the consolidated report.' })

export type ConsolidatedReportMetricSchema = z.infer<typeof ConsolidatedReportMetricSchema>

export const ConsolidatedReportMetricsSchema = z.array(ConsolidatedReportMetricSchema)

export type ConsolidatedReportMetricsSchema = z.infer<typeof ConsolidatedReportMetricsSchema>

export const NextTokenSchema = z
  .string()
  .meta({ description: 'The token to use to retrieve the next set of results.' })

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const Base64StringSchema = z
  .string()
  .meta({
    description:
      '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
  })

export type Base64StringSchema = z.infer<typeof Base64StringSchema>

export const GetConsolidatedReportOutputSchema = z.object({
  Metrics: z
    .intersection(
      ConsolidatedReportMetricsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
        }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
  Base64String: Base64StringSchema.exactOptional(),
})

export type GetConsolidatedReportOutputSchema = z.infer<typeof GetConsolidatedReportOutputSchema>

export const LensNameSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ description: 'The full name of the lens.' })

export type LensNameSchema = z.infer<typeof LensNameSchema>

export const LensDescriptionSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ description: 'The description of the lens.' })

export type LensDescriptionSchema = z.infer<typeof LensDescriptionSchema>

export const LensOwnerSchema = z.string()

export type LensOwnerSchema = z.infer<typeof LensOwnerSchema>

export const ShareInvitationIdSchema = z.string().regex(/[0-9a-f]{32}/)

export type ShareInvitationIdSchema = z.infer<typeof ShareInvitationIdSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const LensSchema = z
  .object({
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN of a lens.' }))
      .exactOptional(),
    LensVersion: z
      .intersection(LensVersionSchema, z.any().meta({ description: 'The version of a lens.' }))
      .exactOptional(),
    Name: LensNameSchema.exactOptional(),
    Description: LensDescriptionSchema.exactOptional(),
    Owner: z
      .intersection(
        LensOwnerSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID that owns the lens.' }),
      )
      .exactOptional(),
    ShareInvitationId: z
      .intersection(
        ShareInvitationIdSchema,
        z.any().meta({ description: 'The ID assigned to the share invitation.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags assigned to the lens.' }))
      .exactOptional(),
  })
  .meta({ description: 'A lens return object.' })

export type LensSchema = z.infer<typeof LensSchema>

export const GetLensOutputSchema = z.object({
  Lens: z
    .intersection(LensSchema, z.any().meta({ description: 'A lens return object.' }))
    .exactOptional(),
})

export type GetLensOutputSchema = z.infer<typeof GetLensOutputSchema>

export const LensStatusSchema = z.enum([
  'CURRENT',
  'NOT_CURRENT',
  'DEPRECATED',
  'DELETED',
  'UNSHARED',
])

export type LensStatusSchema = z.infer<typeof LensStatusSchema>

export const PillarNameSchema = z
  .string()
  .min(1)
  .max(128)
  .meta({ description: 'The name of the pillar.' })

export type PillarNameSchema = z.infer<typeof PillarNameSchema>

export const PillarReviewSummarySchema = z
  .object({
    PillarId: PillarIdSchema.exactOptional(),
    PillarName: PillarNameSchema.exactOptional(),
    Notes: NotesSchema.exactOptional(),
    RiskCounts: RiskCountsSchema.exactOptional(),
  })
  .meta({ description: 'A pillar review summary of a lens review.' })

export type PillarReviewSummarySchema = z.infer<typeof PillarReviewSummarySchema>

export const PillarReviewSummariesSchema = z
  .array(PillarReviewSummarySchema)
  .meta({ description: 'List of pillar review summaries of lens review in a workload.' })

export type PillarReviewSummariesSchema = z.infer<typeof PillarReviewSummariesSchema>

export const LensReviewSchema = z
  .object({
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
    LensVersion: z
      .intersection(LensVersionSchema, z.any().meta({ description: 'The version of the lens.' }))
      .exactOptional(),
    LensName: LensNameSchema.exactOptional(),
    LensStatus: z
      .intersection(LensStatusSchema, z.any().meta({ description: 'The status of the lens.' }))
      .exactOptional(),
    PillarReviewSummaries: PillarReviewSummariesSchema.exactOptional(),
    UpdatedAt: TimestampSchema.exactOptional(),
    Notes: NotesSchema.exactOptional(),
    RiskCounts: RiskCountsSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'A lens review of a question.' })

export type LensReviewSchema = z.infer<typeof LensReviewSchema>

export const GetLensReviewOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
    LensReview: LensReviewSchema.exactOptional(),
  })
  .meta({ description: 'Output of a get lens review call.' })

export type GetLensReviewOutputSchema = z.infer<typeof GetLensReviewOutputSchema>

export const LensReviewReportSchema = z
  .object({
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
    Base64String: Base64StringSchema.exactOptional(),
  })
  .meta({ description: 'A report of a lens review.' })

export type LensReviewReportSchema = z.infer<typeof LensReviewReportSchema>

export const GetLensReviewReportOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
    LensReviewReport: LensReviewReportSchema.exactOptional(),
  })
  .meta({ description: 'Output of a get lens review report call.' })

export type GetLensReviewReportOutputSchema = z.infer<typeof GetLensReviewReportOutputSchema>

export const DifferenceStatusSchema = z.enum(['UPDATED', 'NEW', 'DELETED'])

export type DifferenceStatusSchema = z.infer<typeof DifferenceStatusSchema>

export const QuestionDifferenceSchema = z
  .object({
    QuestionId: QuestionIdSchema.exactOptional(),
    QuestionTitle: QuestionTitleSchema.exactOptional(),
    DifferenceStatus: z
      .intersection(
        DifferenceStatusSchema,
        z.any().meta({ description: 'Indicates the type of change to the question.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A question difference return object.' })

export type QuestionDifferenceSchema = z.infer<typeof QuestionDifferenceSchema>

export const QuestionDifferencesSchema = z.array(QuestionDifferenceSchema)

export type QuestionDifferencesSchema = z.infer<typeof QuestionDifferencesSchema>

export const PillarDifferenceSchema = z
  .object({
    PillarId: PillarIdSchema.exactOptional(),
    PillarName: PillarNameSchema.exactOptional(),
    DifferenceStatus: z
      .intersection(
        DifferenceStatusSchema,
        z.any().meta({ description: 'Indicates the type of change to the pillar.' }),
      )
      .exactOptional(),
    QuestionDifferences: z
      .intersection(
        QuestionDifferencesSchema,
        z.any().meta({ description: 'List of question differences.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A pillar difference return object.' })

export type PillarDifferenceSchema = z.infer<typeof PillarDifferenceSchema>

export const PillarDifferencesSchema = z.array(PillarDifferenceSchema)

export type PillarDifferencesSchema = z.infer<typeof PillarDifferencesSchema>

export const VersionDifferencesSchema = z
  .object({
    PillarDifferences: z
      .intersection(
        PillarDifferencesSchema,
        z
          .any()
          .meta({
            description: 'The differences between the base and latest versions of the lens.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The differences between the base and latest versions of the lens.' })

export type VersionDifferencesSchema = z.infer<typeof VersionDifferencesSchema>

export const GetLensVersionDifferenceOutputSchema = z.object({
  LensAlias: LensAliasSchema.exactOptional(),
  LensArn: z
    .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
    .exactOptional(),
  BaseLensVersion: z
    .intersection(LensVersionSchema, z.any().meta({ description: 'The base version of the lens.' }))
    .exactOptional(),
  TargetLensVersion: z
    .intersection(
      LensVersionSchema,
      z.any().meta({ description: 'The target lens version for the lens.' }),
    )
    .exactOptional(),
  LatestLensVersion: z
    .intersection(
      LensVersionSchema,
      z.any().meta({ description: 'The latest version of the lens.' }),
    )
    .exactOptional(),
  VersionDifferences: VersionDifferencesSchema.exactOptional(),
})

export type GetLensVersionDifferenceOutputSchema = z.infer<
  typeof GetLensVersionDifferenceOutputSchema
>

export const MilestoneNameSchema = z
  .string()
  .min(3)
  .max(100)
  .meta({
    description:
      '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
  })

export type MilestoneNameSchema = z.infer<typeof MilestoneNameSchema>

export const WorkloadDescriptionSchema = z
  .string()
  .min(3)
  .max(250)
  .meta({ description: 'The description for the workload.' })

export type WorkloadDescriptionSchema = z.infer<typeof WorkloadDescriptionSchema>

export const WorkloadEnvironmentSchema = z
  .enum(['PRODUCTION', 'PREPRODUCTION'])
  .meta({ description: 'The environment for the workload.' })

export type WorkloadEnvironmentSchema = z.infer<typeof WorkloadEnvironmentSchema>

export const WorkloadAccountIdsSchema = z
  .array(AwsAccountIdSchema)
  .max(100)
  .meta({
    description: 'The list of Amazon Web Services account IDs associated with the workload.',
  })

export type WorkloadAccountIdsSchema = z.infer<typeof WorkloadAccountIdsSchema>

export const WorkloadAwsRegionsSchema = z
  .array(AwsRegionSchema)
  .max(50)
  .meta({
    description:
      'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
  })

export type WorkloadAwsRegionsSchema = z.infer<typeof WorkloadAwsRegionsSchema>

export const WorkloadNonAwsRegionsSchema = z
  .array(WorkloadNonAwsRegionSchema)
  .max(5)
  .meta({
    description: ' The list of non-Amazon Web Services Regions associated with the workload.',
  })

export type WorkloadNonAwsRegionsSchema = z.infer<typeof WorkloadNonAwsRegionsSchema>

export const WorkloadArchitecturalDesignSchema = z
  .string()
  .regex(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
  .max(2048)
  .meta({ description: 'The URL of the architectural design for the workload.' })

export type WorkloadArchitecturalDesignSchema = z.infer<typeof WorkloadArchitecturalDesignSchema>

export const WorkloadReviewOwnerSchema = z
  .string()
  .min(3)
  .max(255)
  .meta({
    description:
      'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
  })

export type WorkloadReviewOwnerSchema = z.infer<typeof WorkloadReviewOwnerSchema>

export const IsReviewOwnerUpdateAcknowledgedSchema = z.boolean()

export type IsReviewOwnerUpdateAcknowledgedSchema = z.infer<
  typeof IsReviewOwnerUpdateAcknowledgedSchema
>

export const WorkloadIndustryTypeSchema = z
  .string()
  .max(100)
  .meta({
    description:
      '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
  })

export type WorkloadIndustryTypeSchema = z.infer<typeof WorkloadIndustryTypeSchema>

export const WorkloadIndustrySchema = z
  .string()
  .max(100)
  .meta({ description: 'The industry for the workload.' })

export type WorkloadIndustrySchema = z.infer<typeof WorkloadIndustrySchema>

export const WorkloadImprovementStatusSchema = z
  .enum(['NOT_APPLICABLE', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'RISK_ACKNOWLEDGED'])
  .meta({ description: 'The improvement status for a workload.' })

export type WorkloadImprovementStatusSchema = z.infer<typeof WorkloadImprovementStatusSchema>

export const WorkloadPillarPrioritiesSchema = z
  .array(PillarIdSchema)
  .meta({
    description:
      'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
  })

export type WorkloadPillarPrioritiesSchema = z.infer<typeof WorkloadPillarPrioritiesSchema>

export const WorkloadLensesSchema = z
  .array(LensAliasSchema)
  .meta({
    description:
      'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
  })

export type WorkloadLensesSchema = z.infer<typeof WorkloadLensesSchema>

export const WorkloadDiscoveryConfigSchema = z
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

export type WorkloadDiscoveryConfigSchema = z.infer<typeof WorkloadDiscoveryConfigSchema>

export const WorkloadApplicationsSchema = z.array(ApplicationArnSchema).max(1)

export type WorkloadApplicationsSchema = z.infer<typeof WorkloadApplicationsSchema>

export const WorkloadSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    WorkloadArn: WorkloadArnSchema.exactOptional(),
    WorkloadName: WorkloadNameSchema.exactOptional(),
    Description: WorkloadDescriptionSchema.exactOptional(),
    Environment: WorkloadEnvironmentSchema.exactOptional(),
    UpdatedAt: TimestampSchema.exactOptional(),
    AccountIds: WorkloadAccountIdsSchema.exactOptional(),
    AwsRegions: WorkloadAwsRegionsSchema.exactOptional(),
    NonAwsRegions: WorkloadNonAwsRegionsSchema.exactOptional(),
    ArchitecturalDesign: WorkloadArchitecturalDesignSchema.exactOptional(),
    ReviewOwner: WorkloadReviewOwnerSchema.exactOptional(),
    ReviewRestrictionDate: TimestampSchema.exactOptional(),
    IsReviewOwnerUpdateAcknowledged: z
      .intersection(
        IsReviewOwnerUpdateAcknowledgedSchema,
        z
          .any()
          .meta({
            description:
              '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
          }),
      )
      .exactOptional(),
    IndustryType: WorkloadIndustryTypeSchema.exactOptional(),
    Industry: WorkloadIndustrySchema.exactOptional(),
    Notes: NotesSchema.exactOptional(),
    ImprovementStatus: WorkloadImprovementStatusSchema.exactOptional(),
    RiskCounts: RiskCountsSchema.exactOptional(),
    PillarPriorities: WorkloadPillarPrioritiesSchema.exactOptional(),
    Lenses: WorkloadLensesSchema.exactOptional(),
    Owner: AwsAccountIdSchema.exactOptional(),
    ShareInvitationId: z
      .intersection(
        ShareInvitationIdSchema,
        z.any().meta({ description: 'The ID assigned to the share invitation.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags associated with the workload.' }),
      )
      .exactOptional(),
    DiscoveryConfig: z
      .intersection(
        WorkloadDiscoveryConfigSchema,
        z.any().meta({ description: 'Discovery configuration associated to the workload.' }),
      )
      .exactOptional(),
    Applications: z
      .intersection(
        WorkloadApplicationsSchema,
        z
          .any()
          .meta({
            description: 'List of AppRegistry application ARNs associated to the workload.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A workload return object.' })

export type WorkloadSchema = z.infer<typeof WorkloadSchema>

export const MilestoneSchema = z
  .object({
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
    MilestoneName: MilestoneNameSchema.exactOptional(),
    RecordedAt: TimestampSchema.exactOptional(),
    Workload: WorkloadSchema.exactOptional(),
  })
  .meta({ description: 'A milestone return object.' })

export type MilestoneSchema = z.infer<typeof MilestoneSchema>

export const GetMilestoneOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    Milestone: MilestoneSchema.exactOptional(),
  })
  .meta({ description: 'Output of a get milestone call.' })

export type GetMilestoneOutputSchema = z.infer<typeof GetMilestoneOutputSchema>

export const GetWorkloadOutputSchema = z
  .object({ Workload: WorkloadSchema.exactOptional() })
  .meta({ description: 'Output of a get workload call.' })

export type GetWorkloadOutputSchema = z.infer<typeof GetWorkloadOutputSchema>

export const ImportLensStatusSchema = z.enum(['IN_PROGRESS', 'COMPLETE', 'ERROR'])

export type ImportLensStatusSchema = z.infer<typeof ImportLensStatusSchema>

export const ImportLensOutputSchema = z.object({
  LensArn: z
    .intersection(
      LensArnSchema,
      z.any().meta({ description: 'The ARN for the lens that was created or updated.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      ImportLensStatusSchema,
      z.any().meta({ description: 'The status of the imported lens.' }),
    )
    .exactOptional(),
})

export type ImportLensOutputSchema = z.infer<typeof ImportLensOutputSchema>

export const ChoiceAnswerSummarySchema = z
  .object({
    ChoiceId: ChoiceIdSchema.exactOptional(),
    Status: z
      .intersection(ChoiceStatusSchema, z.any().meta({ description: 'The status of a choice.' }))
      .exactOptional(),
    Reason: z
      .intersection(
        ChoiceReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason why a choice is non-applicable to a question in your workload.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A choice summary that has been answered on a question in your workload.' })

export type ChoiceAnswerSummarySchema = z.infer<typeof ChoiceAnswerSummarySchema>

export const ChoiceAnswerSummariesSchema = z.array(ChoiceAnswerSummarySchema)

export type ChoiceAnswerSummariesSchema = z.infer<typeof ChoiceAnswerSummariesSchema>

export const AnswerSummarySchema = z
  .object({
    QuestionId: QuestionIdSchema.exactOptional(),
    PillarId: PillarIdSchema.exactOptional(),
    QuestionTitle: QuestionTitleSchema.exactOptional(),
    Choices: ChoicesSchema.exactOptional(),
    SelectedChoices: SelectedChoicesSchema.exactOptional(),
    ChoiceAnswerSummaries: z
      .intersection(
        ChoiceAnswerSummariesSchema,
        z.any().meta({ description: 'A list of selected choices to a question in your workload.' }),
      )
      .exactOptional(),
    IsApplicable: IsApplicableSchema.exactOptional(),
    Risk: RiskSchema.exactOptional(),
    Reason: z
      .intersection(
        AnswerReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason why a choice is non-applicable to a question in your workload.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An answer summary of a lens review in a workload.' })

export type AnswerSummarySchema = z.infer<typeof AnswerSummarySchema>

export const AnswerSummariesSchema = z
  .array(AnswerSummarySchema)
  .meta({ description: 'List of answer summaries of lens review in a workload.' })

export type AnswerSummariesSchema = z.infer<typeof AnswerSummariesSchema>

export const ListAnswersOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
    AnswerSummaries: AnswerSummariesSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'Output of a list answers call.' })

export type ListAnswersOutputSchema = z.infer<typeof ListAnswersOutputSchema>

export const CheckIdSchema = z.string()

export type CheckIdSchema = z.infer<typeof CheckIdSchema>

export const CheckNameSchema = z.string()

export type CheckNameSchema = z.infer<typeof CheckNameSchema>

export const CheckDescriptionSchema = z.string()

export type CheckDescriptionSchema = z.infer<typeof CheckDescriptionSchema>

export const CheckProviderSchema = z.literal('TRUSTED_ADVISOR')

export type CheckProviderSchema = z.infer<typeof CheckProviderSchema>

export const CheckStatusSchema = z.enum([
  'OKAY',
  'WARNING',
  'ERROR',
  'NOT_AVAILABLE',
  'FETCH_FAILED',
])

export type CheckStatusSchema = z.infer<typeof CheckStatusSchema>

export const FlaggedResourcesSchema = z.int().min(1).max(9999)

export type FlaggedResourcesSchema = z.infer<typeof FlaggedResourcesSchema>

export const CheckFailureReasonSchema = z.enum([
  'ASSUME_ROLE_ERROR',
  'ACCESS_DENIED',
  'UNKNOWN_ERROR',
  'PREMIUM_SUPPORT_REQUIRED',
])

export type CheckFailureReasonSchema = z.infer<typeof CheckFailureReasonSchema>

export const CheckDetailSchema = z
  .object({
    Id: z
      .intersection(CheckIdSchema, z.any().meta({ description: 'Trusted Advisor check ID.' }))
      .exactOptional(),
    Name: z
      .intersection(CheckNameSchema, z.any().meta({ description: 'Trusted Advisor check name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        CheckDescriptionSchema,
        z.any().meta({ description: 'Trusted Advisor check description.' }),
      )
      .exactOptional(),
    Provider: z
      .intersection(
        CheckProviderSchema,
        z.any().meta({ description: 'Provider of the check related to the best practice.' }),
      )
      .exactOptional(),
    LensArn: z
      .intersection(
        LensArnSchema,
        z.any().meta({ description: 'Well-Architected Lens ARN associated to the check.' }),
      )
      .exactOptional(),
    PillarId: PillarIdSchema.exactOptional(),
    QuestionId: QuestionIdSchema.exactOptional(),
    ChoiceId: ChoiceIdSchema.exactOptional(),
    Status: z
      .intersection(
        CheckStatusSchema,
        z.any().meta({ description: 'Status associated to the check.' }),
      )
      .exactOptional(),
    AccountId: AwsAccountIdSchema.exactOptional(),
    FlaggedResources: z
      .intersection(
        FlaggedResourcesSchema,
        z.any().meta({ description: 'Count of flagged resources associated to the check.' }),
      )
      .exactOptional(),
    Reason: z
      .intersection(
        CheckFailureReasonSchema,
        z.any().meta({ description: 'Reason associated to the check.' }),
      )
      .exactOptional(),
    UpdatedAt: TimestampSchema.exactOptional(),
  })
  .meta({
    description:
      'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
  })

export type CheckDetailSchema = z.infer<typeof CheckDetailSchema>

export const CheckDetailsSchema = z.array(CheckDetailSchema)

export type CheckDetailsSchema = z.infer<typeof CheckDetailsSchema>

export const ListCheckDetailsOutputSchema = z.object({
  CheckDetails: z
    .intersection(
      CheckDetailsSchema,
      z
        .any()
        .meta({
          description:
            'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
        }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type ListCheckDetailsOutputSchema = z.infer<typeof ListCheckDetailsOutputSchema>

export const CheckStatusCountSchema = z.int().min(1).max(101)

export type CheckStatusCountSchema = z.infer<typeof CheckStatusCountSchema>

export const AccountSummarySchema = z
  .record(z.string(), CheckStatusCountSchema)
  .meta({
    description:
      'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
  })

export type AccountSummarySchema = z.infer<typeof AccountSummarySchema>

export const CheckSummarySchema = z
  .object({
    Id: z
      .intersection(CheckIdSchema, z.any().meta({ description: 'Trusted Advisor check ID.' }))
      .exactOptional(),
    Name: z
      .intersection(CheckNameSchema, z.any().meta({ description: 'Trusted Advisor check name.' }))
      .exactOptional(),
    Provider: z
      .intersection(
        CheckProviderSchema,
        z.any().meta({ description: 'Provider of the check related to the best practice.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        CheckDescriptionSchema,
        z.any().meta({ description: 'Trusted Advisor check description.' }),
      )
      .exactOptional(),
    UpdatedAt: TimestampSchema.exactOptional(),
    LensArn: z
      .intersection(
        LensArnSchema,
        z.any().meta({ description: 'Well-Architected Lens ARN associated to the check.' }),
      )
      .exactOptional(),
    PillarId: PillarIdSchema.exactOptional(),
    QuestionId: QuestionIdSchema.exactOptional(),
    ChoiceId: ChoiceIdSchema.exactOptional(),
    Status: z
      .intersection(
        CheckStatusSchema,
        z.any().meta({ description: 'Status associated to the check.' }),
      )
      .exactOptional(),
    AccountSummary: z
      .intersection(
        AccountSummarySchema,
        z.any().meta({ description: 'Account summary associated to the check.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Trusted Advisor check summary.' })

export type CheckSummarySchema = z.infer<typeof CheckSummarySchema>

export const CheckSummariesSchema = z.array(CheckSummarySchema)

export type CheckSummariesSchema = z.infer<typeof CheckSummariesSchema>

export const ListCheckSummariesOutputSchema = z.object({
  CheckSummaries: z
    .intersection(
      CheckSummariesSchema,
      z
        .any()
        .meta({
          description:
            'List of Trusted Advisor summaries related to the Well-Architected best practice.',
        }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type ListCheckSummariesOutputSchema = z.infer<typeof ListCheckSummariesOutputSchema>

export const ChoiceImprovementPlanSchema = z
  .object({
    ChoiceId: ChoiceIdSchema.exactOptional(),
    DisplayText: z
      .intersection(
        DisplayTextSchema,
        z.any().meta({ description: 'The display text for the improvement plan.' }),
      )
      .exactOptional(),
    ImprovementPlanUrl: ImprovementPlanUrlSchema.exactOptional(),
  })
  .meta({ description: 'The choice level improvement plan.' })

export type ChoiceImprovementPlanSchema = z.infer<typeof ChoiceImprovementPlanSchema>

export const ChoiceImprovementPlansSchema = z.array(ChoiceImprovementPlanSchema)

export type ChoiceImprovementPlansSchema = z.infer<typeof ChoiceImprovementPlansSchema>

export const ImprovementSummarySchema = z
  .object({
    QuestionId: QuestionIdSchema.exactOptional(),
    PillarId: PillarIdSchema.exactOptional(),
    QuestionTitle: QuestionTitleSchema.exactOptional(),
    Risk: RiskSchema.exactOptional(),
    ImprovementPlanUrl: ImprovementPlanUrlSchema.exactOptional(),
    ImprovementPlans: z
      .intersection(
        ChoiceImprovementPlansSchema,
        z.any().meta({ description: 'The improvement plan details.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An improvement summary of a lens review in a workload.' })

export type ImprovementSummarySchema = z.infer<typeof ImprovementSummarySchema>

export const ImprovementSummariesSchema = z
  .array(ImprovementSummarySchema)
  .meta({ description: 'List of improvement summaries of lens review in a workload.' })

export type ImprovementSummariesSchema = z.infer<typeof ImprovementSummariesSchema>

export const ListLensReviewImprovementsOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
    ImprovementSummaries: ImprovementSummariesSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'Output of a list lens review improvements call.' })

export type ListLensReviewImprovementsOutputSchema = z.infer<
  typeof ListLensReviewImprovementsOutputSchema
>

export const LensReviewSummarySchema = z
  .object({
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
    LensVersion: z
      .intersection(LensVersionSchema, z.any().meta({ description: 'The version of the lens.' }))
      .exactOptional(),
    LensName: LensNameSchema.exactOptional(),
    LensStatus: z
      .intersection(LensStatusSchema, z.any().meta({ description: 'The status of the lens.' }))
      .exactOptional(),
    UpdatedAt: TimestampSchema.exactOptional(),
    RiskCounts: RiskCountsSchema.exactOptional(),
  })
  .meta({ description: 'A lens review summary of a workload.' })

export type LensReviewSummarySchema = z.infer<typeof LensReviewSummarySchema>

export const LensReviewSummariesSchema = z
  .array(LensReviewSummarySchema)
  .meta({ description: 'List of lens summaries of lens reviews of a workload.' })

export type LensReviewSummariesSchema = z.infer<typeof LensReviewSummariesSchema>

export const ListLensReviewsOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
    LensReviewSummaries: LensReviewSummariesSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'Output of a list lens reviews call.' })

export type ListLensReviewsOutputSchema = z.infer<typeof ListLensReviewsOutputSchema>

export const SharedWithSchema = z
  .string()
  .min(12)
  .max(2048)
  .meta({
    description:
      'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
  })

export type SharedWithSchema = z.infer<typeof SharedWithSchema>

export const ShareStatusSchema = z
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

export type ShareStatusSchema = z.infer<typeof ShareStatusSchema>

export const StatusMessageSchema = z.string().min(1).max(512)

export type StatusMessageSchema = z.infer<typeof StatusMessageSchema>

export const LensShareSummarySchema = z
  .object({
    ShareId: ShareIdSchema.exactOptional(),
    SharedWith: SharedWithSchema.exactOptional(),
    Status: ShareStatusSchema.exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'Optional message to compliment the Status field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A lens share summary return object.' })

export type LensShareSummarySchema = z.infer<typeof LensShareSummarySchema>

export const LensShareSummariesSchema = z.array(LensShareSummarySchema)

export type LensShareSummariesSchema = z.infer<typeof LensShareSummariesSchema>

export const ListLensSharesOutputSchema = z.object({
  LensShareSummaries: z
    .intersection(
      LensShareSummariesSchema,
      z.any().meta({ description: 'A list of lens share summaries.' }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type ListLensSharesOutputSchema = z.infer<typeof ListLensSharesOutputSchema>

export const LensTypeSchema = z.enum(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF'])

export type LensTypeSchema = z.infer<typeof LensTypeSchema>

export const LensSummarySchema = z
  .object({
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN of the lens.' }))
      .exactOptional(),
    LensAlias: LensAliasSchema.exactOptional(),
    LensName: LensNameSchema.exactOptional(),
    LensType: z
      .intersection(LensTypeSchema, z.any().meta({ description: 'The type of the lens.' }))
      .exactOptional(),
    Description: LensDescriptionSchema.exactOptional(),
    CreatedAt: TimestampSchema.exactOptional(),
    UpdatedAt: TimestampSchema.exactOptional(),
    LensVersion: z
      .intersection(LensVersionSchema, z.any().meta({ description: 'The version of the lens.' }))
      .exactOptional(),
    Owner: AwsAccountIdSchema.exactOptional(),
    LensStatus: z
      .intersection(LensStatusSchema, z.any().meta({ description: 'The status of the lens.' }))
      .exactOptional(),
  })
  .meta({ description: 'A lens summary of a lens.' })

export type LensSummarySchema = z.infer<typeof LensSummarySchema>

export const LensSummariesSchema = z
  .array(LensSummarySchema)
  .meta({ description: 'List of lens summaries of available lenses.' })

export type LensSummariesSchema = z.infer<typeof LensSummariesSchema>

export const ListLensesOutputSchema = z
  .object({
    LensSummaries: LensSummariesSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'Output of a list lenses call.' })

export type ListLensesOutputSchema = z.infer<typeof ListLensesOutputSchema>

export const WorkloadSummarySchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    WorkloadArn: WorkloadArnSchema.exactOptional(),
    WorkloadName: WorkloadNameSchema.exactOptional(),
    Owner: AwsAccountIdSchema.exactOptional(),
    UpdatedAt: TimestampSchema.exactOptional(),
    Lenses: WorkloadLensesSchema.exactOptional(),
    RiskCounts: RiskCountsSchema.exactOptional(),
    ImprovementStatus: WorkloadImprovementStatusSchema.exactOptional(),
  })
  .meta({ description: 'A workload summary return object.' })

export type WorkloadSummarySchema = z.infer<typeof WorkloadSummarySchema>

export const MilestoneSummarySchema = z
  .object({
    MilestoneNumber: MilestoneNumberSchema.exactOptional(),
    MilestoneName: MilestoneNameSchema.exactOptional(),
    RecordedAt: TimestampSchema.exactOptional(),
    WorkloadSummary: WorkloadSummarySchema.exactOptional(),
  })
  .meta({ description: 'A milestone summary return object.' })

export type MilestoneSummarySchema = z.infer<typeof MilestoneSummarySchema>

export const MilestoneSummariesSchema = z
  .array(MilestoneSummarySchema)
  .meta({ description: 'A list of milestone summaries.' })

export type MilestoneSummariesSchema = z.infer<typeof MilestoneSummariesSchema>

export const ListMilestonesOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    MilestoneSummaries: MilestoneSummariesSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'Output of a list milestones call.' })

export type ListMilestonesOutputSchema = z.infer<typeof ListMilestonesOutputSchema>

export const NotificationTypeSchema = z.enum(['LENS_VERSION_UPGRADED', 'LENS_VERSION_DEPRECATED'])

export type NotificationTypeSchema = z.infer<typeof NotificationTypeSchema>

export const LensUpgradeSummarySchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    WorkloadName: WorkloadNameSchema.exactOptional(),
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
    CurrentLensVersion: z
      .intersection(
        LensVersionSchema,
        z.any().meta({ description: 'The current version of the lens.' }),
      )
      .exactOptional(),
    LatestLensVersion: z
      .intersection(
        LensVersionSchema,
        z.any().meta({ description: 'The latest version of the lens.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lens upgrade summary return object.' })

export type LensUpgradeSummarySchema = z.infer<typeof LensUpgradeSummarySchema>

export const NotificationSummarySchema = z
  .object({
    Type: z
      .intersection(
        NotificationTypeSchema,
        z.any().meta({ description: 'The type of notification.' }),
      )
      .exactOptional(),
    LensUpgradeSummary: z
      .intersection(
        LensUpgradeSummarySchema,
        z.any().meta({ description: 'Summary of lens upgrade.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A notification summary return object.' })

export type NotificationSummarySchema = z.infer<typeof NotificationSummarySchema>

export const NotificationSummariesSchema = z.array(NotificationSummarySchema)

export type NotificationSummariesSchema = z.infer<typeof NotificationSummariesSchema>

export const ListNotificationsOutputSchema = z.object({
  NotificationSummaries: z
    .intersection(
      NotificationSummariesSchema,
      z.any().meta({ description: 'List of lens notification summaries in a workload.' }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type ListNotificationsOutputSchema = z.infer<typeof ListNotificationsOutputSchema>

export const PermissionTypeSchema = z
  .enum(['READONLY', 'CONTRIBUTOR'])
  .meta({ description: 'Permission granted on a workload share.' })

export type PermissionTypeSchema = z.infer<typeof PermissionTypeSchema>

export const ShareResourceTypeSchema = z.enum(['WORKLOAD', 'LENS'])

export type ShareResourceTypeSchema = z.infer<typeof ShareResourceTypeSchema>

export const ShareInvitationSummarySchema = z
  .object({
    ShareInvitationId: z
      .intersection(
        ShareInvitationIdSchema,
        z.any().meta({ description: 'The ID assigned to the share invitation.' }),
      )
      .exactOptional(),
    SharedBy: AwsAccountIdSchema.exactOptional(),
    SharedWith: SharedWithSchema.exactOptional(),
    PermissionType: PermissionTypeSchema.exactOptional(),
    ShareResourceType: z
      .intersection(
        ShareResourceTypeSchema,
        z.any().meta({ description: 'The resource type of the share invitation.' }),
      )
      .exactOptional(),
    WorkloadName: WorkloadNameSchema.exactOptional(),
    WorkloadId: WorkloadIdSchema.exactOptional(),
    LensName: LensNameSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
  })
  .meta({ description: 'A share invitation summary return object.' })

export type ShareInvitationSummarySchema = z.infer<typeof ShareInvitationSummarySchema>

export const ShareInvitationSummariesSchema = z.array(ShareInvitationSummarySchema)

export type ShareInvitationSummariesSchema = z.infer<typeof ShareInvitationSummariesSchema>

export const ListShareInvitationsOutputSchema = z
  .object({
    ShareInvitationSummaries: z
      .intersection(
        ShareInvitationSummariesSchema,
        z.any().meta({ description: 'List of share invitation summaries in a workload.' }),
      )
      .exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'Input for List Share Invitations' })

export type ListShareInvitationsOutputSchema = z.infer<typeof ListShareInvitationsOutputSchema>

export const ListTagsForResourceOutputSchema = z.object({
  Tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags for the resource.' }))
    .exactOptional(),
})

export type ListTagsForResourceOutputSchema = z.infer<typeof ListTagsForResourceOutputSchema>

export const WorkloadShareSummarySchema = z
  .object({
    ShareId: ShareIdSchema.exactOptional(),
    SharedWith: SharedWithSchema.exactOptional(),
    PermissionType: PermissionTypeSchema.exactOptional(),
    Status: ShareStatusSchema.exactOptional(),
    StatusMessage: z
      .intersection(
        StatusMessageSchema,
        z.any().meta({ description: 'Optional message to compliment the Status field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A workload share summary return object.' })

export type WorkloadShareSummarySchema = z.infer<typeof WorkloadShareSummarySchema>

export const WorkloadShareSummariesSchema = z
  .array(WorkloadShareSummarySchema)
  .meta({ description: 'A list of workload share summaries.' })

export type WorkloadShareSummariesSchema = z.infer<typeof WorkloadShareSummariesSchema>

export const ListWorkloadSharesOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    WorkloadShareSummaries: WorkloadShareSummariesSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'Input for List Workload Share' })

export type ListWorkloadSharesOutputSchema = z.infer<typeof ListWorkloadSharesOutputSchema>

export const WorkloadSummariesSchema = z
  .array(WorkloadSummarySchema)
  .meta({ description: 'A list of workload summaries.' })

export type WorkloadSummariesSchema = z.infer<typeof WorkloadSummariesSchema>

export const ListWorkloadsOutputSchema = z
  .object({
    WorkloadSummaries: WorkloadSummariesSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: 'Output of a list workloads call.' })

export type ListWorkloadsOutputSchema = z.infer<typeof ListWorkloadsOutputSchema>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutputSchema = z.infer<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutputSchema = z.infer<typeof UntagResourceOutputSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const UpdateAnswerOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
    Answer: AnswerSchema.exactOptional(),
  })
  .meta({ description: 'Output of a update answer call.' })

export type UpdateAnswerOutputSchema = z.infer<typeof UpdateAnswerOutputSchema>

export const ChoiceUpdateSchema = z
  .object({
    Status: z.intersection(
      ChoiceStatusSchema,
      z.any().meta({ description: 'The status of a choice.' }),
    ),
    Reason: z
      .intersection(
        ChoiceReasonSchema,
        z
          .any()
          .meta({
            description:
              'The reason why a choice is non-applicable to a question in your workload.',
          }),
      )
      .exactOptional(),
    Notes: z
      .intersection(
        ChoiceNotesSchema,
        z.any().meta({ description: 'The notes associated with a choice.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of choices to be updated.' })

export type ChoiceUpdateSchema = z.infer<typeof ChoiceUpdateSchema>

export const UpdateLensReviewOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    LensReview: LensReviewSchema.exactOptional(),
  })
  .meta({ description: 'Output of a update lens review call.' })

export type UpdateLensReviewOutputSchema = z.infer<typeof UpdateLensReviewOutputSchema>

export const ShareInvitationSchema = z
  .object({
    ShareInvitationId: z
      .intersection(
        ShareInvitationIdSchema,
        z.any().meta({ description: 'The ID assigned to the share invitation.' }),
      )
      .exactOptional(),
    ShareResourceType: z
      .intersection(
        ShareResourceTypeSchema,
        z.any().meta({ description: 'The resource type of the share invitation.' }),
      )
      .exactOptional(),
    WorkloadId: WorkloadIdSchema.exactOptional(),
    LensAlias: LensAliasSchema.exactOptional(),
    LensArn: z
      .intersection(LensArnSchema, z.any().meta({ description: 'The ARN for the lens.' }))
      .exactOptional(),
  })
  .meta({ description: 'The share invitation.' })

export type ShareInvitationSchema = z.infer<typeof ShareInvitationSchema>

export const UpdateShareInvitationOutputSchema = z.object({
  ShareInvitation: z
    .intersection(
      ShareInvitationSchema,
      z.any().meta({ description: 'The updated workload or custom lens share invitation.' }),
    )
    .exactOptional(),
})

export type UpdateShareInvitationOutputSchema = z.infer<typeof UpdateShareInvitationOutputSchema>

export const UpdateWorkloadOutputSchema = z
  .object({ Workload: WorkloadSchema.exactOptional() })
  .meta({ description: 'Output of an update workload call.' })

export type UpdateWorkloadOutputSchema = z.infer<typeof UpdateWorkloadOutputSchema>

export const WorkloadShareSchema = z
  .object({
    ShareId: ShareIdSchema.exactOptional(),
    SharedBy: AwsAccountIdSchema.exactOptional(),
    SharedWith: SharedWithSchema.exactOptional(),
    PermissionType: PermissionTypeSchema.exactOptional(),
    Status: ShareStatusSchema.exactOptional(),
    WorkloadName: WorkloadNameSchema.exactOptional(),
    WorkloadId: WorkloadIdSchema.exactOptional(),
  })
  .meta({ description: 'A workload share return object.' })

export type WorkloadShareSchema = z.infer<typeof WorkloadShareSchema>

export const UpdateWorkloadShareOutputSchema = z
  .object({
    WorkloadId: WorkloadIdSchema.exactOptional(),
    WorkloadShare: WorkloadShareSchema.exactOptional(),
  })
  .meta({ description: 'Input for Update Workload Share' })

export type UpdateWorkloadShareOutputSchema = z.infer<typeof UpdateWorkloadShareOutputSchema>

export const LensAliasesSchema = z
  .array(LensAliasSchema)
  .min(1)
  .meta({
    description:
      '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
  })

export type LensAliasesSchema = z.infer<typeof LensAliasesSchema>

export const AssociateLensesInputSchema = z
  .object({ LensAliases: LensAliasesSchema })
  .meta({ description: 'Input to associate lens reviews.' })

export type AssociateLensesInputSchema = z.infer<typeof AssociateLensesInputSchema>

export const ChoiceUpdatesSchema = z.record(z.string(), ChoiceUpdateSchema)

export type ChoiceUpdatesSchema = z.infer<typeof ChoiceUpdatesSchema>

export const ClientRequestTokenSchema = z
  .string()
  .meta({
    description:
      '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
  })

export type ClientRequestTokenSchema = z.infer<typeof ClientRequestTokenSchema>

export const CreateLensShareInputSchema = z.object({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensShareInputSchema = z.infer<typeof CreateLensShareInputSchema>

export const IsMajorVersionSchema = z.boolean()

export type IsMajorVersionSchema = z.infer<typeof IsMajorVersionSchema>

export const CreateLensVersionInputSchema = z.object({
  LensVersion: z.intersection(
    LensVersionSchema,
    z.any().meta({ description: 'The version of the lens being created.' }),
  ),
  IsMajorVersion: z
    .intersection(
      IsMajorVersionSchema,
      z.any().meta({ description: 'Set to true if this new major lens version.' }),
    )
    .exactOptional(),
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensVersionInputSchema = z.infer<typeof CreateLensVersionInputSchema>

export const CreateMilestoneInputSchema = z
  .object({ MilestoneName: MilestoneNameSchema, ClientRequestToken: ClientRequestTokenSchema })
  .meta({ description: 'Input for milestone creation.' })

export type CreateMilestoneInputSchema = z.infer<typeof CreateMilestoneInputSchema>

export const CreateWorkloadInputSchema = z
  .object({
    WorkloadName: WorkloadNameSchema,
    Description: WorkloadDescriptionSchema,
    Environment: WorkloadEnvironmentSchema,
    AccountIds: WorkloadAccountIdsSchema.exactOptional(),
    AwsRegions: WorkloadAwsRegionsSchema.exactOptional(),
    NonAwsRegions: WorkloadNonAwsRegionsSchema.exactOptional(),
    PillarPriorities: WorkloadPillarPrioritiesSchema.exactOptional(),
    ArchitecturalDesign: WorkloadArchitecturalDesignSchema.exactOptional(),
    ReviewOwner: WorkloadReviewOwnerSchema.exactOptional(),
    IndustryType: WorkloadIndustryTypeSchema.exactOptional(),
    Industry: WorkloadIndustrySchema.exactOptional(),
    Lenses: WorkloadLensesSchema,
    Notes: NotesSchema.exactOptional(),
    ClientRequestToken: ClientRequestTokenSchema,
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags to be associated with the workload.' }),
      )
      .exactOptional(),
    DiscoveryConfig: z
      .intersection(
        WorkloadDiscoveryConfigSchema,
        z
          .any()
          .meta({
            description:
              'Well-Architected discovery configuration settings associated to the workload.',
          }),
      )
      .exactOptional(),
    Applications: z
      .intersection(
        WorkloadApplicationsSchema,
        z
          .any()
          .meta({
            description: 'List of AppRegistry application ARNs associated to the workload.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input for workload creation.' })

export type CreateWorkloadInputSchema = z.infer<typeof CreateWorkloadInputSchema>

export const CreateWorkloadShareInputSchema = z
  .object({
    SharedWith: SharedWithSchema,
    PermissionType: PermissionTypeSchema,
    ClientRequestToken: ClientRequestTokenSchema,
  })
  .meta({ description: 'Input for Create Workload Share' })

export type CreateWorkloadShareInputSchema = z.infer<typeof CreateWorkloadShareInputSchema>

export const LensStatusTypeSchema = z.enum(['ALL', 'DRAFT', 'PUBLISHED'])

export type LensStatusTypeSchema = z.infer<typeof LensStatusTypeSchema>

export const DeleteLensInputSchema = z.object({})

export type DeleteLensInputSchema = z.infer<typeof DeleteLensInputSchema>

export const DeleteLensShareInputSchema = z.object({})

export type DeleteLensShareInputSchema = z.infer<typeof DeleteLensShareInputSchema>

export const DeleteWorkloadInputSchema = z
  .object({})
  .meta({ description: 'Input for workload deletion.' })

export type DeleteWorkloadInputSchema = z.infer<typeof DeleteWorkloadInputSchema>

export const DeleteWorkloadShareInputSchema = z
  .object({})
  .meta({ description: 'Input for Delete Workload Share' })

export type DeleteWorkloadShareInputSchema = z.infer<typeof DeleteWorkloadShareInputSchema>

export const DisassociateLensesInputSchema = z
  .object({ LensAliases: LensAliasesSchema })
  .meta({ description: 'Input to disassociate lens reviews.' })

export type DisassociateLensesInputSchema = z.infer<typeof DisassociateLensesInputSchema>

export const ExportLensInputSchema = z.object({})

export type ExportLensInputSchema = z.infer<typeof ExportLensInputSchema>

export const GetAnswerInputSchema = z.object({}).meta({ description: 'Input to get answer.' })

export type GetAnswerInputSchema = z.infer<typeof GetAnswerInputSchema>

export const ReportFormatSchema = z.enum(['PDF', 'JSON'])

export type ReportFormatSchema = z.infer<typeof ReportFormatSchema>

export const IncludeSharedResourcesSchema = z.boolean()

export type IncludeSharedResourcesSchema = z.infer<typeof IncludeSharedResourcesSchema>

export const GetConsolidatedReportMaxResultsSchema = z.int().min(1).max(15)

export type GetConsolidatedReportMaxResultsSchema = z.infer<
  typeof GetConsolidatedReportMaxResultsSchema
>

export const GetConsolidatedReportInputSchema = z.object({})

export type GetConsolidatedReportInputSchema = z.infer<typeof GetConsolidatedReportInputSchema>

export const GetLensInputSchema = z.object({})

export type GetLensInputSchema = z.infer<typeof GetLensInputSchema>

export const GetLensReviewInputSchema = z
  .object({})
  .meta({ description: 'Input to get lens review.' })

export type GetLensReviewInputSchema = z.infer<typeof GetLensReviewInputSchema>

export const GetLensReviewReportInputSchema = z
  .object({})
  .meta({ description: 'Input to get lens review report.' })

export type GetLensReviewReportInputSchema = z.infer<typeof GetLensReviewReportInputSchema>

export const GetLensVersionDifferenceInputSchema = z.object({})

export type GetLensVersionDifferenceInputSchema = z.infer<
  typeof GetLensVersionDifferenceInputSchema
>

export const GetMilestoneInputSchema = z
  .object({})
  .meta({ description: 'Input to get a milestone.' })

export type GetMilestoneInputSchema = z.infer<typeof GetMilestoneInputSchema>

export const GetWorkloadInputSchema = z.object({}).meta({ description: 'Input to get a workload.' })

export type GetWorkloadInputSchema = z.infer<typeof GetWorkloadInputSchema>

export const ImportLensInputSchema = z.object({
  LensAlias: LensAliasSchema.exactOptional(),
  JSONString: z.intersection(
    LensJSONSchema,
    z.any().meta({ description: 'The JSON representation of a lens.' }),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'Tags to associate to a lens.' }))
    .exactOptional(),
})

export type ImportLensInputSchema = z.infer<typeof ImportLensInputSchema>

export const LensNamePrefixSchema = z.string().max(100)

export type LensNamePrefixSchema = z.infer<typeof LensNamePrefixSchema>

export const ListAnswersMaxResultsSchema = z.int().min(1).max(50)

export type ListAnswersMaxResultsSchema = z.infer<typeof ListAnswersMaxResultsSchema>

export const ListAnswersInputSchema = z.object({}).meta({ description: 'Input to list answers.' })

export type ListAnswersInputSchema = z.infer<typeof ListAnswersInputSchema>

export const MaxResultsSchema = z
  .int()
  .min(1)
  .max(50)
  .meta({ description: 'The maximum number of results to return for this request.' })

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListCheckDetailsInputSchema = z.object({
  NextToken: NextTokenSchema.exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  LensArn: z.intersection(
    LensArnSchema,
    z.any().meta({ description: 'Well-Architected Lens ARN.' }),
  ),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckDetailsInputSchema = z.infer<typeof ListCheckDetailsInputSchema>

export const ListCheckSummariesInputSchema = z.object({
  NextToken: NextTokenSchema.exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  LensArn: z.intersection(
    LensArnSchema,
    z.any().meta({ description: 'Well-Architected Lens ARN.' }),
  ),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckSummariesInputSchema = z.infer<typeof ListCheckSummariesInputSchema>

export const ListLensReviewImprovementsMaxResultsSchema = z.int().min(1).max(100)

export type ListLensReviewImprovementsMaxResultsSchema = z.infer<
  typeof ListLensReviewImprovementsMaxResultsSchema
>

export const ListLensReviewImprovementsInputSchema = z
  .object({})
  .meta({ description: 'Input to list lens review improvements.' })

export type ListLensReviewImprovementsInputSchema = z.infer<
  typeof ListLensReviewImprovementsInputSchema
>

export const ListLensReviewsInputSchema = z
  .object({})
  .meta({ description: 'Input to list lens reviews.' })

export type ListLensReviewsInputSchema = z.infer<typeof ListLensReviewsInputSchema>

export const SharedWithPrefixSchema = z.string().max(100)

export type SharedWithPrefixSchema = z.infer<typeof SharedWithPrefixSchema>

export const ListWorkloadSharesMaxResultsSchema = z.int().min(1).max(50)

export type ListWorkloadSharesMaxResultsSchema = z.infer<typeof ListWorkloadSharesMaxResultsSchema>

export const ListLensSharesInputSchema = z.object({})

export type ListLensSharesInputSchema = z.infer<typeof ListLensSharesInputSchema>

export const ListLensesInputSchema = z.object({}).meta({ description: 'Input to list lenses.' })

export type ListLensesInputSchema = z.infer<typeof ListLensesInputSchema>

export const ListMilestonesInputSchema = z
  .object({
    NextToken: NextTokenSchema.exactOptional(),
    MaxResults: MaxResultsSchema.exactOptional(),
  })
  .meta({ description: 'Input to list all milestones for a workload.' })

export type ListMilestonesInputSchema = z.infer<typeof ListMilestonesInputSchema>

export const ListNotificationsMaxResultsSchema = z.int().min(1).max(50)

export type ListNotificationsMaxResultsSchema = z.infer<typeof ListNotificationsMaxResultsSchema>

export const ListNotificationsInputSchema = z.object({
  WorkloadId: WorkloadIdSchema.exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
  MaxResults: z
    .intersection(
      ListNotificationsMaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return for this request.' }),
    )
    .exactOptional(),
})

export type ListNotificationsInputSchema = z.infer<typeof ListNotificationsInputSchema>

export const WorkloadNamePrefixSchema = z
  .string()
  .max(100)
  .meta({
    description:
      'An optional string added to the beginning of each workload name returned in the results.',
  })

export type WorkloadNamePrefixSchema = z.infer<typeof WorkloadNamePrefixSchema>

export const ListShareInvitationsMaxResultsSchema = z.int().min(1).max(50)

export type ListShareInvitationsMaxResultsSchema = z.infer<
  typeof ListShareInvitationsMaxResultsSchema
>

export const ListShareInvitationsInputSchema = z
  .object({})
  .meta({ description: 'Input for List Share Invitations' })

export type ListShareInvitationsInputSchema = z.infer<typeof ListShareInvitationsInputSchema>

export const ListTagsForResourceInputSchema = z.object({})

export type ListTagsForResourceInputSchema = z.infer<typeof ListTagsForResourceInputSchema>

export const ListWorkloadSharesInputSchema = z
  .object({})
  .meta({ description: 'Input for List Workload Share' })

export type ListWorkloadSharesInputSchema = z.infer<typeof ListWorkloadSharesInputSchema>

export const ListWorkloadsMaxResultsSchema = z.int().min(1).max(50)

export type ListWorkloadsMaxResultsSchema = z.infer<typeof ListWorkloadsMaxResultsSchema>

export const ListWorkloadsInputSchema = z
  .object({
    WorkloadNamePrefix: WorkloadNamePrefixSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
    MaxResults: z
      .intersection(
        ListWorkloadsMaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return for this request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to list all workloads.' })

export type ListWorkloadsInputSchema = z.infer<typeof ListWorkloadsInputSchema>

export const OrganizationSharingStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type OrganizationSharingStatusSchema = z.infer<typeof OrganizationSharingStatusSchema>

export const PillarNotesSchema = z
  .record(z.string(), NotesSchema)
  .meta({ description: 'List of pillar notes of a lens review in a workload.' })

export type PillarNotesSchema = z.infer<typeof PillarNotesSchema>

export const ShareInvitationActionSchema = z
  .enum(['ACCEPT', 'REJECT'])
  .meta({ description: 'Share invitation action taken by contributor.' })

export type ShareInvitationActionSchema = z.infer<typeof ShareInvitationActionSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceInputSchema = z.object({
  Tags: z.intersection(TagMapSchema, z.any().meta({ description: 'The tags for the resource.' })),
})

export type TagResourceInputSchema = z.infer<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = z.object({})

export type UntagResourceInputSchema = z.infer<typeof UntagResourceInputSchema>

export const UpdateAnswerInputSchema = z
  .object({
    SelectedChoices: SelectedChoicesSchema.exactOptional(),
    ChoiceUpdates: z
      .intersection(
        ChoiceUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
          }),
      )
      .exactOptional(),
    Notes: NotesSchema.exactOptional(),
    IsApplicable: IsApplicableSchema.exactOptional(),
    Reason: z
      .intersection(
        AnswerReasonSchema,
        z
          .any()
          .meta({ description: 'The reason why a question is not applicable to your workload.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to update answer.' })

export type UpdateAnswerInputSchema = z.infer<typeof UpdateAnswerInputSchema>

export const UpdateGlobalSettingsInputSchema = z.object({
  OrganizationSharingStatus: z
    .intersection(
      OrganizationSharingStatusSchema,
      z.any().meta({ description: 'The status of organization sharing settings.' }),
    )
    .exactOptional(),
})

export type UpdateGlobalSettingsInputSchema = z.infer<typeof UpdateGlobalSettingsInputSchema>

export const UpdateLensReviewInputSchema = z
  .object({
    LensNotes: NotesSchema.exactOptional(),
    PillarNotes: PillarNotesSchema.exactOptional(),
  })
  .meta({ description: 'Input for update lens review.' })

export type UpdateLensReviewInputSchema = z.infer<typeof UpdateLensReviewInputSchema>

export const UpdateShareInvitationInputSchema = z
  .object({ ShareInvitationAction: ShareInvitationActionSchema })
  .meta({ description: 'Input for Update Share Invitation' })

export type UpdateShareInvitationInputSchema = z.infer<typeof UpdateShareInvitationInputSchema>

export const UpdateWorkloadInputSchema = z
  .object({
    WorkloadName: WorkloadNameSchema.exactOptional(),
    Description: WorkloadDescriptionSchema.exactOptional(),
    Environment: WorkloadEnvironmentSchema.exactOptional(),
    AccountIds: WorkloadAccountIdsSchema.exactOptional(),
    AwsRegions: WorkloadAwsRegionsSchema.exactOptional(),
    NonAwsRegions: WorkloadNonAwsRegionsSchema.exactOptional(),
    PillarPriorities: WorkloadPillarPrioritiesSchema.exactOptional(),
    ArchitecturalDesign: WorkloadArchitecturalDesignSchema.exactOptional(),
    ReviewOwner: WorkloadReviewOwnerSchema.exactOptional(),
    IsReviewOwnerUpdateAcknowledged: z
      .intersection(
        IsReviewOwnerUpdateAcknowledgedSchema,
        z
          .any()
          .meta({
            description:
              '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
          }),
      )
      .exactOptional(),
    IndustryType: WorkloadIndustryTypeSchema.exactOptional(),
    Industry: WorkloadIndustrySchema.exactOptional(),
    Notes: NotesSchema.exactOptional(),
    ImprovementStatus: WorkloadImprovementStatusSchema.exactOptional(),
    DiscoveryConfig: z
      .intersection(
        WorkloadDiscoveryConfigSchema,
        z
          .any()
          .meta({
            description:
              'Well-Architected discovery configuration settings to associate to the workload.',
          }),
      )
      .exactOptional(),
    Applications: z
      .intersection(
        WorkloadApplicationsSchema,
        z
          .any()
          .meta({
            description: 'List of AppRegistry application ARNs to associate to the workload.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to update a workload.' })

export type UpdateWorkloadInputSchema = z.infer<typeof UpdateWorkloadInputSchema>

export const UpdateWorkloadShareInputSchema = z
  .object({ PermissionType: PermissionTypeSchema })
  .meta({ description: 'Input for Update Workload Share' })

export type UpdateWorkloadShareInputSchema = z.infer<typeof UpdateWorkloadShareInputSchema>

export const UpgradeLensReviewInputSchema = z.object({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
})

export type UpgradeLensReviewInputSchema = z.infer<typeof UpgradeLensReviewInputSchema>
