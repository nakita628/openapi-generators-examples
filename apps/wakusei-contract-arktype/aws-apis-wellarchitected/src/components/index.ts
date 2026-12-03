import { type } from 'arktype'

export const LensAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
  )

export type LensAliasSchema = typeof LensAliasSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const ShareIdSchema = type('string')
  .and(/[0-9a-f]{32}/)
  .describe('The ID associated with the workload share.')

export type ShareIdSchema = typeof ShareIdSchema.infer

export const CreateLensShareOutputSchema = type({ 'ShareId?': ShareIdSchema })

export type CreateLensShareOutputSchema = typeof CreateLensShareOutputSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededExceptionSchema = typeof ServiceQuotaExceededExceptionSchema.infer

export const LensArnSchema = type('string')

export type LensArnSchema = typeof LensArnSchema.infer

export const LensVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type LensVersionSchema = typeof LensVersionSchema.infer

export const CreateLensVersionOutputSchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
})

export type CreateLensVersionOutputSchema = typeof CreateLensVersionOutputSchema.infer

export const WorkloadIdSchema = type('string')
  .and(/[0-9a-f]{32}/)
  .describe(
    'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
  )

export type WorkloadIdSchema = typeof WorkloadIdSchema.infer

export const MilestoneNumberSchema = type('number.integer >= 1 & number.integer <= 100').describe(
  '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
)

export type MilestoneNumberSchema = typeof MilestoneNumberSchema.infer

export const CreateMilestoneOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
}).describe('Output of a create milestone call.')

export type CreateMilestoneOutputSchema = typeof CreateMilestoneOutputSchema.infer

export const WorkloadArnSchema = type('string').describe('The ARN for the workload.')

export type WorkloadArnSchema = typeof WorkloadArnSchema.infer

export const CreateWorkloadOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadArn?': WorkloadArnSchema,
}).describe('Output of a create workload call.')

export type CreateWorkloadOutputSchema = typeof CreateWorkloadOutputSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/[0-9]{12}/)
  .describe('An Amazon Web Services account ID.')

export type AwsAccountIdSchema = typeof AwsAccountIdSchema.infer

export const AwsRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
  )

export type AwsRegionSchema = typeof AwsRegionSchema.infer

export const WorkloadNonAwsRegionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type WorkloadNonAwsRegionSchema = typeof WorkloadNonAwsRegionSchema.infer

export const PillarIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
  )

export type PillarIdSchema = typeof PillarIdSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TrustedAdvisorIntegrationStatusSchema = type("'ENABLED' | 'DISABLED'")

export type TrustedAdvisorIntegrationStatusSchema =
  typeof TrustedAdvisorIntegrationStatusSchema.infer

export const ApplicationArnSchema = type('string')
  .and(/arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/)
  .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))

export type ApplicationArnSchema = typeof ApplicationArnSchema.infer

export const CreateWorkloadShareOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'ShareId?': ShareIdSchema,
}).describe('Input for Create Workload Share')

export type CreateWorkloadShareOutputSchema = typeof CreateWorkloadShareOutputSchema.infer

export const LensJSONSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 500000 || ctx.mustBe('at most 500000 characters'))

export type LensJSONSchema = typeof LensJSONSchema.infer

export const ExportLensOutputSchema = type({
  'LensJSON?': type(LensJSONSchema).and(
    type('unknown').describe('The JSON representation of a lens.'),
  ),
})

export type ExportLensOutputSchema = typeof ExportLensOutputSchema.infer

export const QuestionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The ID of the question.')

export type QuestionIdSchema = typeof QuestionIdSchema.infer

export const QuestionTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe('The title of the question.')

export type QuestionTitleSchema = typeof QuestionTitleSchema.infer

export const QuestionDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of the question.')

export type QuestionDescriptionSchema = typeof QuestionDescriptionSchema.infer

export const ImprovementPlanUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
  )

export type ImprovementPlanUrlSchema = typeof ImprovementPlanUrlSchema.infer

export const HelpfulResourceUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
  )

export type HelpfulResourceUrlSchema = typeof HelpfulResourceUrlSchema.infer

export const DisplayTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DisplayTextSchema = typeof DisplayTextSchema.infer

export const ChoiceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The ID of a choice.')

export type ChoiceIdSchema = typeof ChoiceIdSchema.infer

export const ChoiceTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe('The title of a choice.')

export type ChoiceTitleSchema = typeof ChoiceTitleSchema.infer

export const ChoiceDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of a choice.')

export type ChoiceDescriptionSchema = typeof ChoiceDescriptionSchema.infer

export const ChoiceContentDisplayTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ChoiceContentDisplayTextSchema = typeof ChoiceContentDisplayTextSchema.infer

export const ChoiceContentUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ChoiceContentUrlSchema = typeof ChoiceContentUrlSchema.infer

export const ChoiceContentSchema = type({
  'DisplayText?': type(ChoiceContentDisplayTextSchema).and(
    type('unknown').describe('The display text for the choice content.'),
  ),
  'Url?': type(ChoiceContentUrlSchema).and(
    type('unknown').describe('The URL for the choice content.'),
  ),
}).describe('The choice content.')

export type ChoiceContentSchema = typeof ChoiceContentSchema.infer

export const AdditionalResourceTypeSchema = type("'HELPFUL_RESOURCE' | 'IMPROVEMENT_PLAN'")

export type AdditionalResourceTypeSchema = typeof AdditionalResourceTypeSchema.infer

export const UrlsSchema = type(ChoiceContentSchema).array()

export type UrlsSchema = typeof UrlsSchema.infer

export const AdditionalResourcesSchema = type({
  'Type?': type(AdditionalResourceTypeSchema).and(
    type('unknown').describe('Type of additional resource for a custom lens.'),
  ),
  'Content?': type(UrlsSchema).and(
    type('unknown').describe(
      'The URLs for additional resources, either helpful resources or improvement plans, for a custom lens. Up to five additional URLs can be specified.',
    ),
  ),
}).describe(
  '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
)

export type AdditionalResourcesSchema = typeof AdditionalResourcesSchema.infer

export const AdditionalResourcesListSchema = type(AdditionalResourcesSchema).array()

export type AdditionalResourcesListSchema = typeof AdditionalResourcesListSchema.infer

export const ChoiceSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'Title?': ChoiceTitleSchema,
  'Description?': ChoiceDescriptionSchema,
  'HelpfulResource?': type(ChoiceContentSchema).and(
    type('unknown').describe(
      '<p>The helpful resource (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one helpful resource.</p>',
    ),
  ),
  'ImprovementPlan?': type(ChoiceContentSchema).and(
    type('unknown').describe(
      '<p>The improvement plan (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one improvement plan.</p>',
    ),
  ),
  'AdditionalResources?': type(AdditionalResourcesListSchema).and(
    type('unknown').describe(
      '<p>The additional resources for a choice in a custom lens.</p> <p>A choice can have up to two additional resources: one of type <code>HELPFUL_RESOURCE</code>, one of type <code>IMPROVEMENT_PLAN</code>, or both.</p>',
    ),
  ),
}).describe('A choice available to answer question.')

export type ChoiceSchema = typeof ChoiceSchema.infer

export const ChoicesSchema = type(ChoiceSchema)
  .array()
  .describe('List of choices available for a question.')

export type ChoicesSchema = typeof ChoicesSchema.infer

export const SelectedChoicesSchema = type(ChoiceIdSchema)
  .array()
  .describe(
    '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
  )

export type SelectedChoicesSchema = typeof SelectedChoicesSchema.infer

export const ChoiceStatusSchema = type("'SELECTED' | 'NOT_APPLICABLE' | 'UNSELECTED'")

export type ChoiceStatusSchema = typeof ChoiceStatusSchema.infer

export const ChoiceReasonSchema = type(
  "'OUT_OF_SCOPE' | 'BUSINESS_PRIORITIES' | 'ARCHITECTURE_CONSTRAINTS' | 'OTHER' | 'NONE'",
)

export type ChoiceReasonSchema = typeof ChoiceReasonSchema.infer

export const ChoiceNotesSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
)

export type ChoiceNotesSchema = typeof ChoiceNotesSchema.infer

export const ChoiceAnswerSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(ChoiceStatusSchema).and(type('unknown').describe('The status of a choice.')),
  'Reason?': type(ChoiceReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
  'Notes?': type(ChoiceNotesSchema).and(
    type('unknown').describe('The notes associated with a choice.'),
  ),
}).describe('A choice that has been answered on a question in your workload.')

export type ChoiceAnswerSchema = typeof ChoiceAnswerSchema.infer

export const ChoiceAnswersSchema = type(ChoiceAnswerSchema).array()

export type ChoiceAnswersSchema = typeof ChoiceAnswersSchema.infer

export const IsApplicableSchema = type('boolean').describe(
  'Defines whether this question is applicable to a lens review.',
)

export type IsApplicableSchema = typeof IsApplicableSchema.infer

export const RiskSchema = type(
  "'UNANSWERED' | 'HIGH' | 'MEDIUM' | 'NONE' | 'NOT_APPLICABLE'",
).describe('The risk for a given workload, lens review, pillar, or question.')

export type RiskSchema = typeof RiskSchema.infer

export const NotesSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
  .describe('The notes associated with the workload.')

export type NotesSchema = typeof NotesSchema.infer

export const AnswerReasonSchema = type(
  "'OUT_OF_SCOPE' | 'BUSINESS_PRIORITIES' | 'ARCHITECTURE_CONSTRAINTS' | 'OTHER' | 'NONE'",
)

export type AnswerReasonSchema = typeof AnswerReasonSchema.infer

export const AnswerSchema = type({
  'QuestionId?': QuestionIdSchema,
  'PillarId?': PillarIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'QuestionDescription?': QuestionDescriptionSchema,
  'ImprovementPlanUrl?': ImprovementPlanUrlSchema,
  'HelpfulResourceUrl?': HelpfulResourceUrlSchema,
  'HelpfulResourceDisplayText?': type(DisplayTextSchema).and(
    type('unknown').describe(
      '<p>The helpful resource text to be displayed for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
    ),
  ),
  'Choices?': ChoicesSchema,
  'SelectedChoices?': SelectedChoicesSchema,
  'ChoiceAnswers?': type(ChoiceAnswersSchema).and(
    type('unknown').describe('A list of selected choices to a question in your workload.'),
  ),
  'IsApplicable?': IsApplicableSchema,
  'Risk?': RiskSchema,
  'Notes?': NotesSchema,
  'Reason?': type(AnswerReasonSchema).and(
    type('unknown').describe('The reason why the question is not applicable to your workload.'),
  ),
}).describe('An answer of the question.')

export type AnswerSchema = typeof AnswerSchema.infer

export const GetAnswerOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Answer?': AnswerSchema,
}).describe('Output of a get answer call.')

export type GetAnswerOutputSchema = typeof GetAnswerOutputSchema.infer

export const MetricTypeSchema = type("'WORKLOAD'")

export type MetricTypeSchema = typeof MetricTypeSchema.infer

export const CountSchema = type('number.integer >= 0').describe(
  'A non-negative integer that denotes how many.',
)

export type CountSchema = typeof CountSchema.infer

export const RiskCountsSchema = type({ '[string]': CountSchema }).describe(
  'A map from risk names to the count of how many questions have that rating.',
)

export type RiskCountsSchema = typeof RiskCountsSchema.infer

export const WorkloadNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
  )

export type WorkloadNameSchema = typeof WorkloadNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The date and time recorded.')

export type TimestampSchema = typeof TimestampSchema.infer

export const BestPracticeSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'ChoiceTitle?': ChoiceTitleSchema,
}).describe(
  'A best practice, or question choice, that has been identified as a risk in this question.',
)

export type BestPracticeSchema = typeof BestPracticeSchema.infer

export const BestPracticesSchema = type(BestPracticeSchema).array()

export type BestPracticesSchema = typeof BestPracticesSchema.infer

export const QuestionMetricSchema = type({
  'QuestionId?': QuestionIdSchema,
  'Risk?': RiskSchema,
  'BestPractices?': type(BestPracticesSchema).and(
    type('unknown').describe(
      'The best practices, or choices, that have been identified as contributing to risk in a question.',
    ),
  ),
}).describe('A metric for a particular question in the pillar. ')

export type QuestionMetricSchema = typeof QuestionMetricSchema.infer

export const QuestionMetricsSchema = type(QuestionMetricSchema).array()

export type QuestionMetricsSchema = typeof QuestionMetricsSchema.infer

export const PillarMetricSchema = type({
  'PillarId?': PillarIdSchema,
  'RiskCounts?': RiskCountsSchema,
  'Questions?': type(QuestionMetricsSchema).and(
    type('unknown').describe('The questions that have been identified as risks in the pillar.'),
  ),
}).describe('A metric for a particular pillar in a lens.')

export type PillarMetricSchema = typeof PillarMetricSchema.infer

export const PillarMetricsSchema = type(PillarMetricSchema).array()

export type PillarMetricsSchema = typeof PillarMetricsSchema.infer

export const LensMetricSchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The lens ARN.')),
  'Pillars?': type(PillarMetricsSchema).and(
    type('unknown').describe('The metrics for the pillars in a lens.'),
  ),
  'RiskCounts?': RiskCountsSchema,
}).describe('A metric for a particular lens in a workload.')

export type LensMetricSchema = typeof LensMetricSchema.infer

export const LensMetricsSchema = type(LensMetricSchema).array()

export type LensMetricsSchema = typeof LensMetricsSchema.infer

export const LensesAppliedCountSchema = type('number.integer >= 0')

export type LensesAppliedCountSchema = typeof LensesAppliedCountSchema.infer

export const ConsolidatedReportMetricSchema = type({
  'MetricType?': type(MetricTypeSchema).and(
    type('unknown').describe(
      'The metric type of a metric in the consolidated report. Currently only WORKLOAD metric types are supported.',
    ),
  ),
  'RiskCounts?': RiskCountsSchema,
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadName?': WorkloadNameSchema,
  'WorkloadArn?': WorkloadArnSchema,
  'UpdatedAt?': TimestampSchema,
  'Lenses?': type(LensMetricsSchema).and(
    type('unknown').describe('The metrics for the lenses in the workload.'),
  ),
  'LensesAppliedCount?': type(LensesAppliedCountSchema).and(
    type('unknown').describe('The total number of lenses applied to the workload.'),
  ),
}).describe('A metric that contributes to the consolidated report.')

export type ConsolidatedReportMetricSchema = typeof ConsolidatedReportMetricSchema.infer

export const ConsolidatedReportMetricsSchema = type(ConsolidatedReportMetricSchema).array()

export type ConsolidatedReportMetricsSchema = typeof ConsolidatedReportMetricsSchema.infer

export const NextTokenSchema = type('string').describe(
  'The token to use to retrieve the next set of results.',
)

export type NextTokenSchema = typeof NextTokenSchema.infer

export const Base64StringSchema = type('string').describe(
  '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
)

export type Base64StringSchema = typeof Base64StringSchema.infer

export const GetConsolidatedReportOutputSchema = type({
  'Metrics?': type(ConsolidatedReportMetricsSchema).and(
    type('unknown').describe(
      '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
    ),
  ),
  'NextToken?': NextTokenSchema,
  'Base64String?': Base64StringSchema,
})

export type GetConsolidatedReportOutputSchema = typeof GetConsolidatedReportOutputSchema.infer

export const LensNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The full name of the lens.')

export type LensNameSchema = typeof LensNameSchema.infer

export const LensDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('The description of the lens.')

export type LensDescriptionSchema = typeof LensDescriptionSchema.infer

export const LensOwnerSchema = type('string')

export type LensOwnerSchema = typeof LensOwnerSchema.infer

export const ShareInvitationIdSchema = type('string').and(/[0-9a-f]{32}/)

export type ShareInvitationIdSchema = typeof ShareInvitationIdSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

export const LensSchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN of a lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of a lens.')),
  'Name?': LensNameSchema,
  'Description?': LensDescriptionSchema,
  'Owner?': type(LensOwnerSchema).and(
    type('unknown').describe('The Amazon Web Services account ID that owns the lens.'),
  ),
  'ShareInvitationId?': type(ShareInvitationIdSchema).and(
    type('unknown').describe('The ID assigned to the share invitation.'),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags assigned to the lens.')),
}).describe('A lens return object.')

export type LensSchema = typeof LensSchema.infer

export const GetLensOutputSchema = type({
  'Lens?': type(LensSchema).and(type('unknown').describe('A lens return object.')),
})

export type GetLensOutputSchema = typeof GetLensOutputSchema.infer

export const LensStatusSchema = type(
  "'CURRENT' | 'NOT_CURRENT' | 'DEPRECATED' | 'DELETED' | 'UNSHARED'",
)

export type LensStatusSchema = typeof LensStatusSchema.infer

export const PillarNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The name of the pillar.')

export type PillarNameSchema = typeof PillarNameSchema.infer

export const PillarReviewSummarySchema = type({
  'PillarId?': PillarIdSchema,
  'PillarName?': PillarNameSchema,
  'Notes?': NotesSchema,
  'RiskCounts?': RiskCountsSchema,
}).describe('A pillar review summary of a lens review.')

export type PillarReviewSummarySchema = typeof PillarReviewSummarySchema.infer

export const PillarReviewSummariesSchema = type(PillarReviewSummarySchema)
  .array()
  .describe('List of pillar review summaries of lens review in a workload.')

export type PillarReviewSummariesSchema = typeof PillarReviewSummariesSchema.infer

export const LensReviewSchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
  'LensName?': LensNameSchema,
  'LensStatus?': type(LensStatusSchema).and(type('unknown').describe('The status of the lens.')),
  'PillarReviewSummaries?': PillarReviewSummariesSchema,
  'UpdatedAt?': TimestampSchema,
  'Notes?': NotesSchema,
  'RiskCounts?': RiskCountsSchema,
  'NextToken?': NextTokenSchema,
}).describe('A lens review of a question.')

export type LensReviewSchema = typeof LensReviewSchema.infer

export const GetLensReviewOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReview?': LensReviewSchema,
}).describe('Output of a get lens review call.')

export type GetLensReviewOutputSchema = typeof GetLensReviewOutputSchema.infer

export const LensReviewReportSchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Base64String?': Base64StringSchema,
}).describe('A report of a lens review.')

export type LensReviewReportSchema = typeof LensReviewReportSchema.infer

export const GetLensReviewReportOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReviewReport?': LensReviewReportSchema,
}).describe('Output of a get lens review report call.')

export type GetLensReviewReportOutputSchema = typeof GetLensReviewReportOutputSchema.infer

export const DifferenceStatusSchema = type("'UPDATED' | 'NEW' | 'DELETED'")

export type DifferenceStatusSchema = typeof DifferenceStatusSchema.infer

export const QuestionDifferenceSchema = type({
  'QuestionId?': QuestionIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'DifferenceStatus?': type(DifferenceStatusSchema).and(
    type('unknown').describe('Indicates the type of change to the question.'),
  ),
}).describe('A question difference return object.')

export type QuestionDifferenceSchema = typeof QuestionDifferenceSchema.infer

export const QuestionDifferencesSchema = type(QuestionDifferenceSchema).array()

export type QuestionDifferencesSchema = typeof QuestionDifferencesSchema.infer

export const PillarDifferenceSchema = type({
  'PillarId?': PillarIdSchema,
  'PillarName?': PillarNameSchema,
  'DifferenceStatus?': type(DifferenceStatusSchema).and(
    type('unknown').describe('Indicates the type of change to the pillar.'),
  ),
  'QuestionDifferences?': type(QuestionDifferencesSchema).and(
    type('unknown').describe('List of question differences.'),
  ),
}).describe('A pillar difference return object.')

export type PillarDifferenceSchema = typeof PillarDifferenceSchema.infer

export const PillarDifferencesSchema = type(PillarDifferenceSchema).array()

export type PillarDifferencesSchema = typeof PillarDifferencesSchema.infer

export const VersionDifferencesSchema = type({
  'PillarDifferences?': type(PillarDifferencesSchema).and(
    type('unknown').describe('The differences between the base and latest versions of the lens.'),
  ),
}).describe('The differences between the base and latest versions of the lens.')

export type VersionDifferencesSchema = typeof VersionDifferencesSchema.infer

export const GetLensVersionDifferenceOutputSchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'BaseLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The base version of the lens.'),
  ),
  'TargetLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The target lens version for the lens.'),
  ),
  'LatestLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The latest version of the lens.'),
  ),
  'VersionDifferences?': VersionDifferencesSchema,
})

export type GetLensVersionDifferenceOutputSchema = typeof GetLensVersionDifferenceOutputSchema.infer

export const MilestoneNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
  )

export type MilestoneNameSchema = typeof MilestoneNameSchema.infer

export const WorkloadDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
  .describe('The description for the workload.')

export type WorkloadDescriptionSchema = typeof WorkloadDescriptionSchema.infer

export const WorkloadEnvironmentSchema = type("'PRODUCTION' | 'PREPRODUCTION'").describe(
  'The environment for the workload.',
)

export type WorkloadEnvironmentSchema = typeof WorkloadEnvironmentSchema.infer

export const WorkloadAccountIdsSchema = type(type(AwsAccountIdSchema).array())
  .and(type('unknown[] <= 100'))
  .describe('The list of Amazon Web Services account IDs associated with the workload.')

export type WorkloadAccountIdsSchema = typeof WorkloadAccountIdsSchema.infer

export const WorkloadAwsRegionsSchema = type(type(AwsRegionSchema).array())
  .and(type('unknown[] <= 50'))
  .describe(
    'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
  )

export type WorkloadAwsRegionsSchema = typeof WorkloadAwsRegionsSchema.infer

export const WorkloadNonAwsRegionsSchema = type(type(WorkloadNonAwsRegionSchema).array())
  .and(type('unknown[] <= 5'))
  .describe(' The list of non-Amazon Web Services Regions associated with the workload.')

export type WorkloadNonAwsRegionsSchema = typeof WorkloadNonAwsRegionsSchema.infer

export const WorkloadArchitecturalDesignSchema = type('string')
  .and(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The URL of the architectural design for the workload.')

export type WorkloadArchitecturalDesignSchema = typeof WorkloadArchitecturalDesignSchema.infer

export const WorkloadReviewOwnerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
  )

export type WorkloadReviewOwnerSchema = typeof WorkloadReviewOwnerSchema.infer

export const IsReviewOwnerUpdateAcknowledgedSchema = type('boolean')

export type IsReviewOwnerUpdateAcknowledgedSchema =
  typeof IsReviewOwnerUpdateAcknowledgedSchema.infer

export const WorkloadIndustryTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
  )

export type WorkloadIndustryTypeSchema = typeof WorkloadIndustryTypeSchema.infer

export const WorkloadIndustrySchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe('The industry for the workload.')

export type WorkloadIndustrySchema = typeof WorkloadIndustrySchema.infer

export const WorkloadImprovementStatusSchema = type(
  "'NOT_APPLICABLE' | 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'RISK_ACKNOWLEDGED'",
).describe('The improvement status for a workload.')

export type WorkloadImprovementStatusSchema = typeof WorkloadImprovementStatusSchema.infer

export const WorkloadPillarPrioritiesSchema = type(PillarIdSchema)
  .array()
  .describe(
    'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
  )

export type WorkloadPillarPrioritiesSchema = typeof WorkloadPillarPrioritiesSchema.infer

export const WorkloadLensesSchema = type(LensAliasSchema)
  .array()
  .describe(
    'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
  )

export type WorkloadLensesSchema = typeof WorkloadLensesSchema.infer

export const WorkloadDiscoveryConfigSchema = type({
  'TrustedAdvisorIntegrationStatus?': type(TrustedAdvisorIntegrationStatusSchema).and(
    type('unknown').describe(
      'Discovery integration status in respect to Trusted Advisor for the workload.',
    ),
  ),
}).describe('Discovery configuration associated to the workload.')

export type WorkloadDiscoveryConfigSchema = typeof WorkloadDiscoveryConfigSchema.infer

export const WorkloadApplicationsSchema = type(type(ApplicationArnSchema).array()).and(
  type('unknown[] <= 1'),
)

export type WorkloadApplicationsSchema = typeof WorkloadApplicationsSchema.infer

export const WorkloadSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadArn?': WorkloadArnSchema,
  'WorkloadName?': WorkloadNameSchema,
  'Description?': WorkloadDescriptionSchema,
  'Environment?': WorkloadEnvironmentSchema,
  'UpdatedAt?': TimestampSchema,
  'AccountIds?': WorkloadAccountIdsSchema,
  'AwsRegions?': WorkloadAwsRegionsSchema,
  'NonAwsRegions?': WorkloadNonAwsRegionsSchema,
  'ArchitecturalDesign?': WorkloadArchitecturalDesignSchema,
  'ReviewOwner?': WorkloadReviewOwnerSchema,
  'ReviewRestrictionDate?': TimestampSchema,
  'IsReviewOwnerUpdateAcknowledged?': type(IsReviewOwnerUpdateAcknowledgedSchema).and(
    type('unknown').describe(
      '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
    ),
  ),
  'IndustryType?': WorkloadIndustryTypeSchema,
  'Industry?': WorkloadIndustrySchema,
  'Notes?': NotesSchema,
  'ImprovementStatus?': WorkloadImprovementStatusSchema,
  'RiskCounts?': RiskCountsSchema,
  'PillarPriorities?': WorkloadPillarPrioritiesSchema,
  'Lenses?': WorkloadLensesSchema,
  'Owner?': AwsAccountIdSchema,
  'ShareInvitationId?': type(ShareInvitationIdSchema).and(
    type('unknown').describe('The ID assigned to the share invitation.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags associated with the workload.'),
  ),
  'DiscoveryConfig?': type(WorkloadDiscoveryConfigSchema).and(
    type('unknown').describe('Discovery configuration associated to the workload.'),
  ),
  'Applications?': type(WorkloadApplicationsSchema).and(
    type('unknown').describe('List of AppRegistry application ARNs associated to the workload.'),
  ),
}).describe('A workload return object.')

export type WorkloadSchema = typeof WorkloadSchema.infer

export const MilestoneSchema = type({
  'MilestoneNumber?': MilestoneNumberSchema,
  'MilestoneName?': MilestoneNameSchema,
  'RecordedAt?': TimestampSchema,
  'Workload?': WorkloadSchema,
}).describe('A milestone return object.')

export type MilestoneSchema = typeof MilestoneSchema.infer

export const GetMilestoneOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'Milestone?': MilestoneSchema,
}).describe('Output of a get milestone call.')

export type GetMilestoneOutputSchema = typeof GetMilestoneOutputSchema.infer

export const GetWorkloadOutputSchema = type({ 'Workload?': WorkloadSchema }).describe(
  'Output of a get workload call.',
)

export type GetWorkloadOutputSchema = typeof GetWorkloadOutputSchema.infer

export const ImportLensStatusSchema = type("'IN_PROGRESS' | 'COMPLETE' | 'ERROR'")

export type ImportLensStatusSchema = typeof ImportLensStatusSchema.infer

export const ImportLensOutputSchema = type({
  'LensArn?': type(LensArnSchema).and(
    type('unknown').describe('The ARN for the lens that was created or updated.'),
  ),
  'Status?': type(ImportLensStatusSchema).and(
    type('unknown').describe('The status of the imported lens.'),
  ),
})

export type ImportLensOutputSchema = typeof ImportLensOutputSchema.infer

export const ChoiceAnswerSummarySchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(ChoiceStatusSchema).and(type('unknown').describe('The status of a choice.')),
  'Reason?': type(ChoiceReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
}).describe('A choice summary that has been answered on a question in your workload.')

export type ChoiceAnswerSummarySchema = typeof ChoiceAnswerSummarySchema.infer

export const ChoiceAnswerSummariesSchema = type(ChoiceAnswerSummarySchema).array()

export type ChoiceAnswerSummariesSchema = typeof ChoiceAnswerSummariesSchema.infer

export const AnswerSummarySchema = type({
  'QuestionId?': QuestionIdSchema,
  'PillarId?': PillarIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'Choices?': ChoicesSchema,
  'SelectedChoices?': SelectedChoicesSchema,
  'ChoiceAnswerSummaries?': type(ChoiceAnswerSummariesSchema).and(
    type('unknown').describe('A list of selected choices to a question in your workload.'),
  ),
  'IsApplicable?': IsApplicableSchema,
  'Risk?': RiskSchema,
  'Reason?': type(AnswerReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
}).describe('An answer summary of a lens review in a workload.')

export type AnswerSummarySchema = typeof AnswerSummarySchema.infer

export const AnswerSummariesSchema = type(AnswerSummarySchema)
  .array()
  .describe('List of answer summaries of lens review in a workload.')

export type AnswerSummariesSchema = typeof AnswerSummariesSchema.infer

export const ListAnswersOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'AnswerSummaries?': AnswerSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list answers call.')

export type ListAnswersOutputSchema = typeof ListAnswersOutputSchema.infer

export const CheckIdSchema = type('string')

export type CheckIdSchema = typeof CheckIdSchema.infer

export const CheckNameSchema = type('string')

export type CheckNameSchema = typeof CheckNameSchema.infer

export const CheckDescriptionSchema = type('string')

export type CheckDescriptionSchema = typeof CheckDescriptionSchema.infer

export const CheckProviderSchema = type("'TRUSTED_ADVISOR'")

export type CheckProviderSchema = typeof CheckProviderSchema.infer

export const CheckStatusSchema = type(
  "'OKAY' | 'WARNING' | 'ERROR' | 'NOT_AVAILABLE' | 'FETCH_FAILED'",
)

export type CheckStatusSchema = typeof CheckStatusSchema.infer

export const FlaggedResourcesSchema = type('number.integer >= 1 & number.integer <= 9999')

export type FlaggedResourcesSchema = typeof FlaggedResourcesSchema.infer

export const CheckFailureReasonSchema = type(
  "'ASSUME_ROLE_ERROR' | 'ACCESS_DENIED' | 'UNKNOWN_ERROR' | 'PREMIUM_SUPPORT_REQUIRED'",
)

export type CheckFailureReasonSchema = typeof CheckFailureReasonSchema.infer

export const CheckDetailSchema = type({
  'Id?': type(CheckIdSchema).and(type('unknown').describe('Trusted Advisor check ID.')),
  'Name?': type(CheckNameSchema).and(type('unknown').describe('Trusted Advisor check name.')),
  'Description?': type(CheckDescriptionSchema).and(
    type('unknown').describe('Trusted Advisor check description.'),
  ),
  'Provider?': type(CheckProviderSchema).and(
    type('unknown').describe('Provider of the check related to the best practice.'),
  ),
  'LensArn?': type(LensArnSchema).and(
    type('unknown').describe('Well-Architected Lens ARN associated to the check.'),
  ),
  'PillarId?': PillarIdSchema,
  'QuestionId?': QuestionIdSchema,
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(CheckStatusSchema).and(
    type('unknown').describe('Status associated to the check.'),
  ),
  'AccountId?': AwsAccountIdSchema,
  'FlaggedResources?': type(FlaggedResourcesSchema).and(
    type('unknown').describe('Count of flagged resources associated to the check.'),
  ),
  'Reason?': type(CheckFailureReasonSchema).and(
    type('unknown').describe('Reason associated to the check.'),
  ),
  'UpdatedAt?': TimestampSchema,
}).describe(
  'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
)

export type CheckDetailSchema = typeof CheckDetailSchema.infer

export const CheckDetailsSchema = type(CheckDetailSchema).array()

export type CheckDetailsSchema = typeof CheckDetailsSchema.infer

export const ListCheckDetailsOutputSchema = type({
  'CheckDetails?': type(CheckDetailsSchema).and(
    type('unknown').describe(
      'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
    ),
  ),
  'NextToken?': NextTokenSchema,
})

export type ListCheckDetailsOutputSchema = typeof ListCheckDetailsOutputSchema.infer

export const CheckStatusCountSchema = type('number.integer >= 1 & number.integer <= 101')

export type CheckStatusCountSchema = typeof CheckStatusCountSchema.infer

export const AccountSummarySchema = type({ '[string]': CheckStatusCountSchema }).describe(
  'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
)

export type AccountSummarySchema = typeof AccountSummarySchema.infer

export const CheckSummarySchema = type({
  'Id?': type(CheckIdSchema).and(type('unknown').describe('Trusted Advisor check ID.')),
  'Name?': type(CheckNameSchema).and(type('unknown').describe('Trusted Advisor check name.')),
  'Provider?': type(CheckProviderSchema).and(
    type('unknown').describe('Provider of the check related to the best practice.'),
  ),
  'Description?': type(CheckDescriptionSchema).and(
    type('unknown').describe('Trusted Advisor check description.'),
  ),
  'UpdatedAt?': TimestampSchema,
  'LensArn?': type(LensArnSchema).and(
    type('unknown').describe('Well-Architected Lens ARN associated to the check.'),
  ),
  'PillarId?': PillarIdSchema,
  'QuestionId?': QuestionIdSchema,
  'ChoiceId?': ChoiceIdSchema,
  'Status?': type(CheckStatusSchema).and(
    type('unknown').describe('Status associated to the check.'),
  ),
  'AccountSummary?': type(AccountSummarySchema).and(
    type('unknown').describe('Account summary associated to the check.'),
  ),
}).describe('Trusted Advisor check summary.')

export type CheckSummarySchema = typeof CheckSummarySchema.infer

export const CheckSummariesSchema = type(CheckSummarySchema).array()

export type CheckSummariesSchema = typeof CheckSummariesSchema.infer

export const ListCheckSummariesOutputSchema = type({
  'CheckSummaries?': type(CheckSummariesSchema).and(
    type('unknown').describe(
      'List of Trusted Advisor summaries related to the Well-Architected best practice.',
    ),
  ),
  'NextToken?': NextTokenSchema,
})

export type ListCheckSummariesOutputSchema = typeof ListCheckSummariesOutputSchema.infer

export const ChoiceImprovementPlanSchema = type({
  'ChoiceId?': ChoiceIdSchema,
  'DisplayText?': type(DisplayTextSchema).and(
    type('unknown').describe('The display text for the improvement plan.'),
  ),
  'ImprovementPlanUrl?': ImprovementPlanUrlSchema,
}).describe('The choice level improvement plan.')

export type ChoiceImprovementPlanSchema = typeof ChoiceImprovementPlanSchema.infer

export const ChoiceImprovementPlansSchema = type(ChoiceImprovementPlanSchema).array()

export type ChoiceImprovementPlansSchema = typeof ChoiceImprovementPlansSchema.infer

export const ImprovementSummarySchema = type({
  'QuestionId?': QuestionIdSchema,
  'PillarId?': PillarIdSchema,
  'QuestionTitle?': QuestionTitleSchema,
  'Risk?': RiskSchema,
  'ImprovementPlanUrl?': ImprovementPlanUrlSchema,
  'ImprovementPlans?': type(ChoiceImprovementPlansSchema).and(
    type('unknown').describe('The improvement plan details.'),
  ),
}).describe('An improvement summary of a lens review in a workload.')

export type ImprovementSummarySchema = typeof ImprovementSummarySchema.infer

export const ImprovementSummariesSchema = type(ImprovementSummarySchema)
  .array()
  .describe('List of improvement summaries of lens review in a workload.')

export type ImprovementSummariesSchema = typeof ImprovementSummariesSchema.infer

export const ListLensReviewImprovementsOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'ImprovementSummaries?': ImprovementSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list lens review improvements call.')

export type ListLensReviewImprovementsOutputSchema =
  typeof ListLensReviewImprovementsOutputSchema.infer

export const LensReviewSummarySchema = type({
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
  'LensName?': LensNameSchema,
  'LensStatus?': type(LensStatusSchema).and(type('unknown').describe('The status of the lens.')),
  'UpdatedAt?': TimestampSchema,
  'RiskCounts?': RiskCountsSchema,
}).describe('A lens review summary of a workload.')

export type LensReviewSummarySchema = typeof LensReviewSummarySchema.infer

export const LensReviewSummariesSchema = type(LensReviewSummarySchema)
  .array()
  .describe('List of lens summaries of lens reviews of a workload.')

export type LensReviewSummariesSchema = typeof LensReviewSummariesSchema.infer

export const ListLensReviewsOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneNumber?': MilestoneNumberSchema,
  'LensReviewSummaries?': LensReviewSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list lens reviews call.')

export type ListLensReviewsOutputSchema = typeof ListLensReviewsOutputSchema.infer

export const SharedWithSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
  )

export type SharedWithSchema = typeof SharedWithSchema.infer

export const ShareStatusSchema = type(
  "'ACCEPTED' | 'REJECTED' | 'PENDING' | 'REVOKED' | 'EXPIRED' | 'ASSOCIATING' | 'ASSOCIATED' | 'FAILED'",
).describe('The status of a workload share.')

export type ShareStatusSchema = typeof ShareStatusSchema.infer

export const StatusMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type StatusMessageSchema = typeof StatusMessageSchema.infer

export const LensShareSummarySchema = type({
  'ShareId?': ShareIdSchema,
  'SharedWith?': SharedWithSchema,
  'Status?': ShareStatusSchema,
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Optional message to compliment the Status field.'),
  ),
}).describe('A lens share summary return object.')

export type LensShareSummarySchema = typeof LensShareSummarySchema.infer

export const LensShareSummariesSchema = type(LensShareSummarySchema).array()

export type LensShareSummariesSchema = typeof LensShareSummariesSchema.infer

export const ListLensSharesOutputSchema = type({
  'LensShareSummaries?': type(LensShareSummariesSchema).and(
    type('unknown').describe('A list of lens share summaries.'),
  ),
  'NextToken?': NextTokenSchema,
})

export type ListLensSharesOutputSchema = typeof ListLensSharesOutputSchema.infer

export const LensTypeSchema = type("'AWS_OFFICIAL' | 'CUSTOM_SHARED' | 'CUSTOM_SELF'")

export type LensTypeSchema = typeof LensTypeSchema.infer

export const LensSummarySchema = type({
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN of the lens.')),
  'LensAlias?': LensAliasSchema,
  'LensName?': LensNameSchema,
  'LensType?': type(LensTypeSchema).and(type('unknown').describe('The type of the lens.')),
  'Description?': LensDescriptionSchema,
  'CreatedAt?': TimestampSchema,
  'UpdatedAt?': TimestampSchema,
  'LensVersion?': type(LensVersionSchema).and(type('unknown').describe('The version of the lens.')),
  'Owner?': AwsAccountIdSchema,
  'LensStatus?': type(LensStatusSchema).and(type('unknown').describe('The status of the lens.')),
}).describe('A lens summary of a lens.')

export type LensSummarySchema = typeof LensSummarySchema.infer

export const LensSummariesSchema = type(LensSummarySchema)
  .array()
  .describe('List of lens summaries of available lenses.')

export type LensSummariesSchema = typeof LensSummariesSchema.infer

export const ListLensesOutputSchema = type({
  'LensSummaries?': LensSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list lenses call.')

export type ListLensesOutputSchema = typeof ListLensesOutputSchema.infer

export const WorkloadSummarySchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadArn?': WorkloadArnSchema,
  'WorkloadName?': WorkloadNameSchema,
  'Owner?': AwsAccountIdSchema,
  'UpdatedAt?': TimestampSchema,
  'Lenses?': WorkloadLensesSchema,
  'RiskCounts?': RiskCountsSchema,
  'ImprovementStatus?': WorkloadImprovementStatusSchema,
}).describe('A workload summary return object.')

export type WorkloadSummarySchema = typeof WorkloadSummarySchema.infer

export const MilestoneSummarySchema = type({
  'MilestoneNumber?': MilestoneNumberSchema,
  'MilestoneName?': MilestoneNameSchema,
  'RecordedAt?': TimestampSchema,
  'WorkloadSummary?': WorkloadSummarySchema,
}).describe('A milestone summary return object.')

export type MilestoneSummarySchema = typeof MilestoneSummarySchema.infer

export const MilestoneSummariesSchema = type(MilestoneSummarySchema)
  .array()
  .describe('A list of milestone summaries.')

export type MilestoneSummariesSchema = typeof MilestoneSummariesSchema.infer

export const ListMilestonesOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'MilestoneSummaries?': MilestoneSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list milestones call.')

export type ListMilestonesOutputSchema = typeof ListMilestonesOutputSchema.infer

export const NotificationTypeSchema = type("'LENS_VERSION_UPGRADED' | 'LENS_VERSION_DEPRECATED'")

export type NotificationTypeSchema = typeof NotificationTypeSchema.infer

export const LensUpgradeSummarySchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadName?': WorkloadNameSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'CurrentLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The current version of the lens.'),
  ),
  'LatestLensVersion?': type(LensVersionSchema).and(
    type('unknown').describe('The latest version of the lens.'),
  ),
}).describe('Lens upgrade summary return object.')

export type LensUpgradeSummarySchema = typeof LensUpgradeSummarySchema.infer

export const NotificationSummarySchema = type({
  'Type?': type(NotificationTypeSchema).and(type('unknown').describe('The type of notification.')),
  'LensUpgradeSummary?': type(LensUpgradeSummarySchema).and(
    type('unknown').describe('Summary of lens upgrade.'),
  ),
}).describe('A notification summary return object.')

export type NotificationSummarySchema = typeof NotificationSummarySchema.infer

export const NotificationSummariesSchema = type(NotificationSummarySchema).array()

export type NotificationSummariesSchema = typeof NotificationSummariesSchema.infer

export const ListNotificationsOutputSchema = type({
  'NotificationSummaries?': type(NotificationSummariesSchema).and(
    type('unknown').describe('List of lens notification summaries in a workload.'),
  ),
  'NextToken?': NextTokenSchema,
})

export type ListNotificationsOutputSchema = typeof ListNotificationsOutputSchema.infer

export const PermissionTypeSchema = type("'READONLY' | 'CONTRIBUTOR'").describe(
  'Permission granted on a workload share.',
)

export type PermissionTypeSchema = typeof PermissionTypeSchema.infer

export const ShareResourceTypeSchema = type("'WORKLOAD' | 'LENS'")

export type ShareResourceTypeSchema = typeof ShareResourceTypeSchema.infer

export const ShareInvitationSummarySchema = type({
  'ShareInvitationId?': type(ShareInvitationIdSchema).and(
    type('unknown').describe('The ID assigned to the share invitation.'),
  ),
  'SharedBy?': AwsAccountIdSchema,
  'SharedWith?': SharedWithSchema,
  'PermissionType?': PermissionTypeSchema,
  'ShareResourceType?': type(ShareResourceTypeSchema).and(
    type('unknown').describe('The resource type of the share invitation.'),
  ),
  'WorkloadName?': WorkloadNameSchema,
  'WorkloadId?': WorkloadIdSchema,
  'LensName?': LensNameSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
}).describe('A share invitation summary return object.')

export type ShareInvitationSummarySchema = typeof ShareInvitationSummarySchema.infer

export const ShareInvitationSummariesSchema = type(ShareInvitationSummarySchema).array()

export type ShareInvitationSummariesSchema = typeof ShareInvitationSummariesSchema.infer

export const ListShareInvitationsOutputSchema = type({
  'ShareInvitationSummaries?': type(ShareInvitationSummariesSchema).and(
    type('unknown').describe('List of share invitation summaries in a workload.'),
  ),
  'NextToken?': NextTokenSchema,
}).describe('Input for List Share Invitations')

export type ListShareInvitationsOutputSchema = typeof ListShareInvitationsOutputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'Tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type ListTagsForResourceOutputSchema = typeof ListTagsForResourceOutputSchema.infer

export const WorkloadShareSummarySchema = type({
  'ShareId?': ShareIdSchema,
  'SharedWith?': SharedWithSchema,
  'PermissionType?': PermissionTypeSchema,
  'Status?': ShareStatusSchema,
  'StatusMessage?': type(StatusMessageSchema).and(
    type('unknown').describe('Optional message to compliment the Status field.'),
  ),
}).describe('A workload share summary return object.')

export type WorkloadShareSummarySchema = typeof WorkloadShareSummarySchema.infer

export const WorkloadShareSummariesSchema = type(WorkloadShareSummarySchema)
  .array()
  .describe('A list of workload share summaries.')

export type WorkloadShareSummariesSchema = typeof WorkloadShareSummariesSchema.infer

export const ListWorkloadSharesOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadShareSummaries?': WorkloadShareSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Input for List Workload Share')

export type ListWorkloadSharesOutputSchema = typeof ListWorkloadSharesOutputSchema.infer

export const WorkloadSummariesSchema = type(WorkloadSummarySchema)
  .array()
  .describe('A list of workload summaries.')

export type WorkloadSummariesSchema = typeof WorkloadSummariesSchema.infer

export const ListWorkloadsOutputSchema = type({
  'WorkloadSummaries?': WorkloadSummariesSchema,
  'NextToken?': NextTokenSchema,
}).describe('Output of a list workloads call.')

export type ListWorkloadsOutputSchema = typeof ListWorkloadsOutputSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutputSchema = typeof TagResourceOutputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutputSchema = typeof UntagResourceOutputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const UpdateAnswerOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
  'Answer?': AnswerSchema,
}).describe('Output of a update answer call.')

export type UpdateAnswerOutputSchema = typeof UpdateAnswerOutputSchema.infer

export const ChoiceUpdateSchema = type({
  Status: type(ChoiceStatusSchema).and(type('unknown').describe('The status of a choice.')),
  'Reason?': type(ChoiceReasonSchema).and(
    type('unknown').describe(
      'The reason why a choice is non-applicable to a question in your workload.',
    ),
  ),
  'Notes?': type(ChoiceNotesSchema).and(
    type('unknown').describe('The notes associated with a choice.'),
  ),
}).describe('A list of choices to be updated.')

export type ChoiceUpdateSchema = typeof ChoiceUpdateSchema.infer

export const UpdateLensReviewOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'LensReview?': LensReviewSchema,
}).describe('Output of a update lens review call.')

export type UpdateLensReviewOutputSchema = typeof UpdateLensReviewOutputSchema.infer

export const ShareInvitationSchema = type({
  'ShareInvitationId?': type(ShareInvitationIdSchema).and(
    type('unknown').describe('The ID assigned to the share invitation.'),
  ),
  'ShareResourceType?': type(ShareResourceTypeSchema).and(
    type('unknown').describe('The resource type of the share invitation.'),
  ),
  'WorkloadId?': WorkloadIdSchema,
  'LensAlias?': LensAliasSchema,
  'LensArn?': type(LensArnSchema).and(type('unknown').describe('The ARN for the lens.')),
}).describe('The share invitation.')

export type ShareInvitationSchema = typeof ShareInvitationSchema.infer

export const UpdateShareInvitationOutputSchema = type({
  'ShareInvitation?': type(ShareInvitationSchema).and(
    type('unknown').describe('The updated workload or custom lens share invitation.'),
  ),
})

export type UpdateShareInvitationOutputSchema = typeof UpdateShareInvitationOutputSchema.infer

export const UpdateWorkloadOutputSchema = type({ 'Workload?': WorkloadSchema }).describe(
  'Output of an update workload call.',
)

export type UpdateWorkloadOutputSchema = typeof UpdateWorkloadOutputSchema.infer

export const WorkloadShareSchema = type({
  'ShareId?': ShareIdSchema,
  'SharedBy?': AwsAccountIdSchema,
  'SharedWith?': SharedWithSchema,
  'PermissionType?': PermissionTypeSchema,
  'Status?': ShareStatusSchema,
  'WorkloadName?': WorkloadNameSchema,
  'WorkloadId?': WorkloadIdSchema,
}).describe('A workload share return object.')

export type WorkloadShareSchema = typeof WorkloadShareSchema.infer

export const UpdateWorkloadShareOutputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'WorkloadShare?': WorkloadShareSchema,
}).describe('Input for Update Workload Share')

export type UpdateWorkloadShareOutputSchema = typeof UpdateWorkloadShareOutputSchema.infer

export const LensAliasesSchema = type(type(LensAliasSchema).array())
  .and(type('unknown[] >= 1'))
  .describe(
    '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
  )

export type LensAliasesSchema = typeof LensAliasesSchema.infer

export const AssociateLensesInputSchema = type({ LensAliases: LensAliasesSchema }).describe(
  'Input to associate lens reviews.',
)

export type AssociateLensesInputSchema = typeof AssociateLensesInputSchema.infer

export const ChoiceUpdatesSchema = type({ '[string]': ChoiceUpdateSchema })

export type ChoiceUpdatesSchema = typeof ChoiceUpdatesSchema.infer

export const ClientRequestTokenSchema = type('string').describe(
  '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
)

export type ClientRequestTokenSchema = typeof ClientRequestTokenSchema.infer

export const CreateLensShareInputSchema = type({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensShareInputSchema = typeof CreateLensShareInputSchema.infer

export const IsMajorVersionSchema = type('boolean')

export type IsMajorVersionSchema = typeof IsMajorVersionSchema.infer

export const CreateLensVersionInputSchema = type({
  LensVersion: type(LensVersionSchema).and(
    type('unknown').describe('The version of the lens being created.'),
  ),
  'IsMajorVersion?': type(IsMajorVersionSchema).and(
    type('unknown').describe('Set to true if this new major lens version.'),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensVersionInputSchema = typeof CreateLensVersionInputSchema.infer

export const CreateMilestoneInputSchema = type({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).describe('Input for milestone creation.')

export type CreateMilestoneInputSchema = typeof CreateMilestoneInputSchema.infer

export const CreateWorkloadInputSchema = type({
  WorkloadName: WorkloadNameSchema,
  Description: WorkloadDescriptionSchema,
  Environment: WorkloadEnvironmentSchema,
  'AccountIds?': WorkloadAccountIdsSchema,
  'AwsRegions?': WorkloadAwsRegionsSchema,
  'NonAwsRegions?': WorkloadNonAwsRegionsSchema,
  'PillarPriorities?': WorkloadPillarPrioritiesSchema,
  'ArchitecturalDesign?': WorkloadArchitecturalDesignSchema,
  'ReviewOwner?': WorkloadReviewOwnerSchema,
  'IndustryType?': WorkloadIndustryTypeSchema,
  'Industry?': WorkloadIndustrySchema,
  Lenses: WorkloadLensesSchema,
  'Notes?': NotesSchema,
  ClientRequestToken: ClientRequestTokenSchema,
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags to be associated with the workload.'),
  ),
  'DiscoveryConfig?': type(WorkloadDiscoveryConfigSchema).and(
    type('unknown').describe(
      'Well-Architected discovery configuration settings associated to the workload.',
    ),
  ),
  'Applications?': type(WorkloadApplicationsSchema).and(
    type('unknown').describe('List of AppRegistry application ARNs associated to the workload.'),
  ),
}).describe('Input for workload creation.')

export type CreateWorkloadInputSchema = typeof CreateWorkloadInputSchema.infer

export const CreateWorkloadShareInputSchema = type({
  SharedWith: SharedWithSchema,
  PermissionType: PermissionTypeSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).describe('Input for Create Workload Share')

export type CreateWorkloadShareInputSchema = typeof CreateWorkloadShareInputSchema.infer

export const LensStatusTypeSchema = type("'ALL' | 'DRAFT' | 'PUBLISHED'")

export type LensStatusTypeSchema = typeof LensStatusTypeSchema.infer

export const DeleteLensInputSchema = type({})

export type DeleteLensInputSchema = typeof DeleteLensInputSchema.infer

export const DeleteLensShareInputSchema = type({})

export type DeleteLensShareInputSchema = typeof DeleteLensShareInputSchema.infer

export const DeleteWorkloadInputSchema = type({}).describe('Input for workload deletion.')

export type DeleteWorkloadInputSchema = typeof DeleteWorkloadInputSchema.infer

export const DeleteWorkloadShareInputSchema = type({}).describe('Input for Delete Workload Share')

export type DeleteWorkloadShareInputSchema = typeof DeleteWorkloadShareInputSchema.infer

export const DisassociateLensesInputSchema = type({ LensAliases: LensAliasesSchema }).describe(
  'Input to disassociate lens reviews.',
)

export type DisassociateLensesInputSchema = typeof DisassociateLensesInputSchema.infer

export const ExportLensInputSchema = type({})

export type ExportLensInputSchema = typeof ExportLensInputSchema.infer

export const GetAnswerInputSchema = type({}).describe('Input to get answer.')

export type GetAnswerInputSchema = typeof GetAnswerInputSchema.infer

export const ReportFormatSchema = type("'PDF' | 'JSON'")

export type ReportFormatSchema = typeof ReportFormatSchema.infer

export const IncludeSharedResourcesSchema = type('boolean')

export type IncludeSharedResourcesSchema = typeof IncludeSharedResourcesSchema.infer

export const GetConsolidatedReportMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 15',
)

export type GetConsolidatedReportMaxResultsSchema =
  typeof GetConsolidatedReportMaxResultsSchema.infer

export const GetConsolidatedReportInputSchema = type({})

export type GetConsolidatedReportInputSchema = typeof GetConsolidatedReportInputSchema.infer

export const GetLensInputSchema = type({})

export type GetLensInputSchema = typeof GetLensInputSchema.infer

export const GetLensReviewInputSchema = type({}).describe('Input to get lens review.')

export type GetLensReviewInputSchema = typeof GetLensReviewInputSchema.infer

export const GetLensReviewReportInputSchema = type({}).describe('Input to get lens review report.')

export type GetLensReviewReportInputSchema = typeof GetLensReviewReportInputSchema.infer

export const GetLensVersionDifferenceInputSchema = type({})

export type GetLensVersionDifferenceInputSchema = typeof GetLensVersionDifferenceInputSchema.infer

export const GetMilestoneInputSchema = type({}).describe('Input to get a milestone.')

export type GetMilestoneInputSchema = typeof GetMilestoneInputSchema.infer

export const GetWorkloadInputSchema = type({}).describe('Input to get a workload.')

export type GetWorkloadInputSchema = typeof GetWorkloadInputSchema.infer

export const ImportLensInputSchema = type({
  'LensAlias?': LensAliasSchema,
  JSONString: type(LensJSONSchema).and(
    type('unknown').describe('The JSON representation of a lens.'),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
  'Tags?': type(TagMapSchema).and(type('unknown').describe('Tags to associate to a lens.')),
})

export type ImportLensInputSchema = typeof ImportLensInputSchema.infer

export const LensNamePrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type LensNamePrefixSchema = typeof LensNamePrefixSchema.infer

export const ListAnswersMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListAnswersMaxResultsSchema = typeof ListAnswersMaxResultsSchema.infer

export const ListAnswersInputSchema = type({}).describe('Input to list answers.')

export type ListAnswersInputSchema = typeof ListAnswersInputSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 50').describe(
  'The maximum number of results to return for this request.',
)

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListCheckDetailsInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
  LensArn: type(LensArnSchema).and(type('unknown').describe('Well-Architected Lens ARN.')),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckDetailsInputSchema = typeof ListCheckDetailsInputSchema.infer

export const ListCheckSummariesInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
  LensArn: type(LensArnSchema).and(type('unknown').describe('Well-Architected Lens ARN.')),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckSummariesInputSchema = typeof ListCheckSummariesInputSchema.infer

export const ListLensReviewImprovementsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ListLensReviewImprovementsMaxResultsSchema =
  typeof ListLensReviewImprovementsMaxResultsSchema.infer

export const ListLensReviewImprovementsInputSchema = type({}).describe(
  'Input to list lens review improvements.',
)

export type ListLensReviewImprovementsInputSchema =
  typeof ListLensReviewImprovementsInputSchema.infer

export const ListLensReviewsInputSchema = type({}).describe('Input to list lens reviews.')

export type ListLensReviewsInputSchema = typeof ListLensReviewsInputSchema.infer

export const SharedWithPrefixSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type SharedWithPrefixSchema = typeof SharedWithPrefixSchema.infer

export const ListWorkloadSharesMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListWorkloadSharesMaxResultsSchema = typeof ListWorkloadSharesMaxResultsSchema.infer

export const ListLensSharesInputSchema = type({})

export type ListLensSharesInputSchema = typeof ListLensSharesInputSchema.infer

export const ListLensesInputSchema = type({}).describe('Input to list lenses.')

export type ListLensesInputSchema = typeof ListLensesInputSchema.infer

export const ListMilestonesInputSchema = type({
  'NextToken?': NextTokenSchema,
  'MaxResults?': MaxResultsSchema,
}).describe('Input to list all milestones for a workload.')

export type ListMilestonesInputSchema = typeof ListMilestonesInputSchema.infer

export const ListNotificationsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListNotificationsMaxResultsSchema = typeof ListNotificationsMaxResultsSchema.infer

export const ListNotificationsInputSchema = type({
  'WorkloadId?': WorkloadIdSchema,
  'NextToken?': NextTokenSchema,
  'MaxResults?': type(ListNotificationsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return for this request.'),
  ),
})

export type ListNotificationsInputSchema = typeof ListNotificationsInputSchema.infer

export const WorkloadNamePrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    'An optional string added to the beginning of each workload name returned in the results.',
  )

export type WorkloadNamePrefixSchema = typeof WorkloadNamePrefixSchema.infer

export const ListShareInvitationsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type ListShareInvitationsMaxResultsSchema = typeof ListShareInvitationsMaxResultsSchema.infer

export const ListShareInvitationsInputSchema = type({}).describe('Input for List Share Invitations')

export type ListShareInvitationsInputSchema = typeof ListShareInvitationsInputSchema.infer

export const ListTagsForResourceInputSchema = type({})

export type ListTagsForResourceInputSchema = typeof ListTagsForResourceInputSchema.infer

export const ListWorkloadSharesInputSchema = type({}).describe('Input for List Workload Share')

export type ListWorkloadSharesInputSchema = typeof ListWorkloadSharesInputSchema.infer

export const ListWorkloadsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListWorkloadsMaxResultsSchema = typeof ListWorkloadsMaxResultsSchema.infer

export const ListWorkloadsInputSchema = type({
  'WorkloadNamePrefix?': WorkloadNamePrefixSchema,
  'NextToken?': NextTokenSchema,
  'MaxResults?': type(ListWorkloadsMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return for this request.'),
  ),
}).describe('Input to list all workloads.')

export type ListWorkloadsInputSchema = typeof ListWorkloadsInputSchema.infer

export const OrganizationSharingStatusSchema = type("'ENABLED' | 'DISABLED'")

export type OrganizationSharingStatusSchema = typeof OrganizationSharingStatusSchema.infer

export const PillarNotesSchema = type({ '[string]': NotesSchema }).describe(
  'List of pillar notes of a lens review in a workload.',
)

export type PillarNotesSchema = typeof PillarNotesSchema.infer

export const ShareInvitationActionSchema = type("'ACCEPT' | 'REJECT'").describe(
  'Share invitation action taken by contributor.',
)

export type ShareInvitationActionSchema = typeof ShareInvitationActionSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceInputSchema = type({
  Tags: type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type TagResourceInputSchema = typeof TagResourceInputSchema.infer

export const UntagResourceInputSchema = type({})

export type UntagResourceInputSchema = typeof UntagResourceInputSchema.infer

export const UpdateAnswerInputSchema = type({
  'SelectedChoices?': SelectedChoicesSchema,
  'ChoiceUpdates?': type(ChoiceUpdatesSchema).and(
    type('unknown').describe(
      'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
    ),
  ),
  'Notes?': NotesSchema,
  'IsApplicable?': IsApplicableSchema,
  'Reason?': type(AnswerReasonSchema).and(
    type('unknown').describe('The reason why a question is not applicable to your workload.'),
  ),
}).describe('Input to update answer.')

export type UpdateAnswerInputSchema = typeof UpdateAnswerInputSchema.infer

export const UpdateGlobalSettingsInputSchema = type({
  'OrganizationSharingStatus?': type(OrganizationSharingStatusSchema).and(
    type('unknown').describe('The status of organization sharing settings.'),
  ),
})

export type UpdateGlobalSettingsInputSchema = typeof UpdateGlobalSettingsInputSchema.infer

export const UpdateLensReviewInputSchema = type({
  'LensNotes?': NotesSchema,
  'PillarNotes?': PillarNotesSchema,
}).describe('Input for update lens review.')

export type UpdateLensReviewInputSchema = typeof UpdateLensReviewInputSchema.infer

export const UpdateShareInvitationInputSchema = type({
  ShareInvitationAction: ShareInvitationActionSchema,
}).describe('Input for Update Share Invitation')

export type UpdateShareInvitationInputSchema = typeof UpdateShareInvitationInputSchema.infer

export const UpdateWorkloadInputSchema = type({
  'WorkloadName?': WorkloadNameSchema,
  'Description?': WorkloadDescriptionSchema,
  'Environment?': WorkloadEnvironmentSchema,
  'AccountIds?': WorkloadAccountIdsSchema,
  'AwsRegions?': WorkloadAwsRegionsSchema,
  'NonAwsRegions?': WorkloadNonAwsRegionsSchema,
  'PillarPriorities?': WorkloadPillarPrioritiesSchema,
  'ArchitecturalDesign?': WorkloadArchitecturalDesignSchema,
  'ReviewOwner?': WorkloadReviewOwnerSchema,
  'IsReviewOwnerUpdateAcknowledged?': type(IsReviewOwnerUpdateAcknowledgedSchema).and(
    type('unknown').describe(
      '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
    ),
  ),
  'IndustryType?': WorkloadIndustryTypeSchema,
  'Industry?': WorkloadIndustrySchema,
  'Notes?': NotesSchema,
  'ImprovementStatus?': WorkloadImprovementStatusSchema,
  'DiscoveryConfig?': type(WorkloadDiscoveryConfigSchema).and(
    type('unknown').describe(
      'Well-Architected discovery configuration settings to associate to the workload.',
    ),
  ),
  'Applications?': type(WorkloadApplicationsSchema).and(
    type('unknown').describe('List of AppRegistry application ARNs to associate to the workload.'),
  ),
}).describe('Input to update a workload.')

export type UpdateWorkloadInputSchema = typeof UpdateWorkloadInputSchema.infer

export const UpdateWorkloadShareInputSchema = type({
  PermissionType: PermissionTypeSchema,
}).describe('Input for Update Workload Share')

export type UpdateWorkloadShareInputSchema = typeof UpdateWorkloadShareInputSchema.infer

export const UpgradeLensReviewInputSchema = type({
  MilestoneName: MilestoneNameSchema,
  'ClientRequestToken?': ClientRequestTokenSchema,
})

export type UpgradeLensReviewInputSchema = typeof UpgradeLensReviewInputSchema.infer
