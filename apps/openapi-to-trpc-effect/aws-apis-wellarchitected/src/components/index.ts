import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const LensAliasSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({
  description:
    '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
})

export type LensAliasSchema = Schema.Schema.Type<typeof LensAliasSchema>

export const ValidationExceptionSchema = Schema.Unknown

export type ValidationExceptionSchema = Schema.Schema.Type<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Schema.Unknown

export type ResourceNotFoundExceptionSchema = Schema.Schema.Type<
  typeof ResourceNotFoundExceptionSchema
>

export const ConflictExceptionSchema = Schema.Unknown

export type ConflictExceptionSchema = Schema.Schema.Type<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Schema.Unknown

export type InternalServerExceptionSchema = Schema.Schema.Type<typeof InternalServerExceptionSchema>

export const AccessDeniedExceptionSchema = Schema.Unknown

export type AccessDeniedExceptionSchema = Schema.Schema.Type<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Schema.Unknown

export type ThrottlingExceptionSchema = Schema.Schema.Type<typeof ThrottlingExceptionSchema>

export const ShareIdSchema = Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
  description: 'The ID associated with the workload share.',
})

export type ShareIdSchema = Schema.Schema.Type<typeof ShareIdSchema>

export const CreateLensShareOutputSchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
})

export type CreateLensShareOutputSchema = Schema.Schema.Type<typeof CreateLensShareOutputSchema>

export const ServiceQuotaExceededExceptionSchema = Schema.Unknown

export type ServiceQuotaExceededExceptionSchema = Schema.Schema.Type<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LensArnSchema = Schema.String

export type LensArnSchema = Schema.Schema.Type<typeof LensArnSchema>

export const LensVersionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
)

export type LensVersionSchema = Schema.Schema.Type<typeof LensVersionSchema>

export const CreateLensVersionOutputSchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type CreateLensVersionOutputSchema = Schema.Schema.Type<typeof CreateLensVersionOutputSchema>

export const WorkloadIdSchema = Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
  description:
    'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
})

export type WorkloadIdSchema = Schema.Schema.Type<typeof WorkloadIdSchema>

export const MilestoneNumberSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({
  description:
    '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
})

export type MilestoneNumberSchema = Schema.Schema.Type<typeof MilestoneNumberSchema>

export const CreateMilestoneOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
}).annotate({ description: 'Output of a create milestone call.' })

export type CreateMilestoneOutputSchema = Schema.Schema.Type<typeof CreateMilestoneOutputSchema>

export const WorkloadArnSchema = Schema.String.annotate({
  description: 'The ARN for the workload.',
})

export type WorkloadArnSchema = Schema.Schema.Type<typeof WorkloadArnSchema>

export const CreateWorkloadOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
}).annotate({ description: 'Output of a create workload call.' })

export type CreateWorkloadOutputSchema = Schema.Schema.Type<typeof CreateWorkloadOutputSchema>

export const AwsAccountIdSchema = Schema.String.check(Schema.isPattern(/[0-9]{12}/)).annotate({
  description: 'An Amazon Web Services account ID.',
})

export type AwsAccountIdSchema = Schema.Schema.Type<typeof AwsAccountIdSchema>

export const AwsRegionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
})

export type AwsRegionSchema = Schema.Schema.Type<typeof AwsRegionSchema>

export const WorkloadNonAwsRegionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 25, {
    expected: 'a string of at most 25 characters',
  }),
)

export type WorkloadNonAwsRegionSchema = Schema.Schema.Type<typeof WorkloadNonAwsRegionSchema>

export const PillarIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description:
    '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
})

export type PillarIdSchema = Schema.Schema.Type<typeof PillarIdSchema>

export const TagValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type TagValueSchema = Schema.Schema.Type<typeof TagValueSchema>

export const TrustedAdvisorIntegrationStatusSchema = Schema.Literals(['ENABLED', 'DISABLED'])

export type TrustedAdvisorIntegrationStatusSchema = Schema.Schema.Type<
  typeof TrustedAdvisorIntegrationStatusSchema
>

export const ApplicationArnSchema = Schema.String.check(
  Schema.isPattern(
    /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/,
  ),
  Schema.makeFilter((input) => [...input].length <= 2084, {
    expected: 'a string of at most 2084 characters',
  }),
)

export type ApplicationArnSchema = Schema.Schema.Type<typeof ApplicationArnSchema>

export const CreateWorkloadShareOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  ShareId: Schema.optionalKey(ShareIdSchema),
}).annotate({ description: 'Input for Create Workload Share' })

export type CreateWorkloadShareOutputSchema = Schema.Schema.Type<
  typeof CreateWorkloadShareOutputSchema
>

export const LensJSONSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 500000, {
    expected: 'a string of at most 500000 characters',
  }),
)

export type LensJSONSchema = Schema.Schema.Type<typeof LensJSONSchema>

export const ExportLensOutputSchema = Schema.Struct({
  LensJSON: Schema.optionalKey(
    (() => {
      const M0 = LensJSONSchema
      const M1 = Schema.Unknown.annotate({ description: 'The JSON representation of a lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ExportLensOutputSchema = Schema.Schema.Type<typeof ExportLensOutputSchema>

export const QuestionIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ description: 'The ID of the question.' })

export type QuestionIdSchema = Schema.Schema.Type<typeof QuestionIdSchema>

export const QuestionTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
).annotate({ description: 'The title of the question.' })

export type QuestionTitleSchema = Schema.Schema.Type<typeof QuestionTitleSchema>

export const QuestionDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'The description of the question.' })

export type QuestionDescriptionSchema = Schema.Schema.Type<typeof QuestionDescriptionSchema>

export const ImprovementPlanUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({
  description:
    '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
})

export type ImprovementPlanUrlSchema = Schema.Schema.Type<typeof ImprovementPlanUrlSchema>

export const HelpfulResourceUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({
  description:
    '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
})

export type HelpfulResourceUrlSchema = Schema.Schema.Type<typeof HelpfulResourceUrlSchema>

export const DisplayTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type DisplayTextSchema = Schema.Schema.Type<typeof DisplayTextSchema>

export const ChoiceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ description: 'The ID of a choice.' })

export type ChoiceIdSchema = Schema.Schema.Type<typeof ChoiceIdSchema>

export const ChoiceTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
).annotate({ description: 'The title of a choice.' })

export type ChoiceTitleSchema = Schema.Schema.Type<typeof ChoiceTitleSchema>

export const ChoiceDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'The description of a choice.' })

export type ChoiceDescriptionSchema = Schema.Schema.Type<typeof ChoiceDescriptionSchema>

export const ChoiceContentDisplayTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type ChoiceContentDisplayTextSchema = Schema.Schema.Type<
  typeof ChoiceContentDisplayTextSchema
>

export const ChoiceContentUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type ChoiceContentUrlSchema = Schema.Schema.Type<typeof ChoiceContentUrlSchema>

export const ChoiceContentSchema = Schema.Struct({
  DisplayText: Schema.optionalKey(
    (() => {
      const M0 = ChoiceContentDisplayTextSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The display text for the choice content.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Url: Schema.optionalKey(
    (() => {
      const M0 = ChoiceContentUrlSchema
      const M1 = Schema.Unknown.annotate({ description: 'The URL for the choice content.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The choice content.' })

export type ChoiceContentSchema = Schema.Schema.Type<typeof ChoiceContentSchema>

export const AdditionalResourceTypeSchema = Schema.Literals([
  'HELPFUL_RESOURCE',
  'IMPROVEMENT_PLAN',
])

export type AdditionalResourceTypeSchema = Schema.Schema.Type<typeof AdditionalResourceTypeSchema>

export const UrlsSchema = Schema.Array(ChoiceContentSchema)

export type UrlsSchema = Schema.Schema.Type<typeof UrlsSchema>

export const AdditionalResourcesSchema = Schema.Struct({
  Type: Schema.optionalKey(
    (() => {
      const M0 = AdditionalResourceTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Type of additional resource for a custom lens.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Content: Schema.optionalKey(
    (() => {
      const M0 = UrlsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The URLs for additional resources, either helpful resources or improvement plans, for a custom lens. Up to five additional URLs can be specified.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
})

export type AdditionalResourcesSchema = Schema.Schema.Type<typeof AdditionalResourcesSchema>

export const AdditionalResourcesListSchema = Schema.Array(AdditionalResourcesSchema)

export type AdditionalResourcesListSchema = Schema.Schema.Type<typeof AdditionalResourcesListSchema>

export const ChoiceSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Title: Schema.optionalKey(ChoiceTitleSchema),
  Description: Schema.optionalKey(ChoiceDescriptionSchema),
  HelpfulResource: Schema.optionalKey(
    (() => {
      const M0 = ChoiceContentSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The helpful resource (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one helpful resource.</p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ImprovementPlan: Schema.optionalKey(
    (() => {
      const M0 = ChoiceContentSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The improvement plan (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one improvement plan.</p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AdditionalResources: Schema.optionalKey(
    (() => {
      const M0 = AdditionalResourcesListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The additional resources for a choice in a custom lens.</p> <p>A choice can have up to two additional resources: one of type <code>HELPFUL_RESOURCE</code>, one of type <code>IMPROVEMENT_PLAN</code>, or both.</p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A choice available to answer question.' })

export type ChoiceSchema = Schema.Schema.Type<typeof ChoiceSchema>

export const ChoicesSchema = Schema.Array(ChoiceSchema).annotate({
  description: 'List of choices available for a question.',
})

export type ChoicesSchema = Schema.Schema.Type<typeof ChoicesSchema>

export const SelectedChoicesSchema = Schema.Array(ChoiceIdSchema).annotate({
  description:
    '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
})

export type SelectedChoicesSchema = Schema.Schema.Type<typeof SelectedChoicesSchema>

export const ChoiceStatusSchema = Schema.Literals(['SELECTED', 'NOT_APPLICABLE', 'UNSELECTED'])

export type ChoiceStatusSchema = Schema.Schema.Type<typeof ChoiceStatusSchema>

export const ChoiceReasonSchema = Schema.Literals([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
])

export type ChoiceReasonSchema = Schema.Schema.Type<typeof ChoiceReasonSchema>

export const ChoiceNotesSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
)

export type ChoiceNotesSchema = Schema.Schema.Type<typeof ChoiceNotesSchema>

export const ChoiceAnswerSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Status: Schema.optionalKey(
    (() => {
      const M0 = ChoiceStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of a choice.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Reason: Schema.optionalKey(
    (() => {
      const M0 = ChoiceReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a choice is non-applicable to a question in your workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Notes: Schema.optionalKey(
    (() => {
      const M0 = ChoiceNotesSchema
      const M1 = Schema.Unknown.annotate({ description: 'The notes associated with a choice.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A choice that has been answered on a question in your workload.' })

export type ChoiceAnswerSchema = Schema.Schema.Type<typeof ChoiceAnswerSchema>

export const ChoiceAnswersSchema = Schema.Array(ChoiceAnswerSchema)

export type ChoiceAnswersSchema = Schema.Schema.Type<typeof ChoiceAnswersSchema>

export const IsApplicableSchema = Schema.Boolean.annotate({
  description: 'Defines whether this question is applicable to a lens review.',
})

export type IsApplicableSchema = Schema.Schema.Type<typeof IsApplicableSchema>

export const RiskSchema = Schema.Literals([
  'UNANSWERED',
  'HIGH',
  'MEDIUM',
  'NONE',
  'NOT_APPLICABLE',
]).annotate({ description: 'The risk for a given workload, lens review, pillar, or question.' })

export type RiskSchema = Schema.Schema.Type<typeof RiskSchema>

export const NotesSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2084, {
    expected: 'a string of at most 2084 characters',
  }),
).annotate({ description: 'The notes associated with the workload.' })

export type NotesSchema = Schema.Schema.Type<typeof NotesSchema>

export const AnswerReasonSchema = Schema.Literals([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
])

export type AnswerReasonSchema = Schema.Schema.Type<typeof AnswerReasonSchema>

export const AnswerSchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionTitle: Schema.optionalKey(QuestionTitleSchema),
  QuestionDescription: Schema.optionalKey(QuestionDescriptionSchema),
  ImprovementPlanUrl: Schema.optionalKey(ImprovementPlanUrlSchema),
  HelpfulResourceUrl: Schema.optionalKey(HelpfulResourceUrlSchema),
  HelpfulResourceDisplayText: Schema.optionalKey(
    (() => {
      const M0 = DisplayTextSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The helpful resource text to be displayed for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Choices: Schema.optionalKey(ChoicesSchema),
  SelectedChoices: Schema.optionalKey(SelectedChoicesSchema),
  ChoiceAnswers: Schema.optionalKey(
    (() => {
      const M0 = ChoiceAnswersSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A list of selected choices to a question in your workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IsApplicable: Schema.optionalKey(IsApplicableSchema),
  Risk: Schema.optionalKey(RiskSchema),
  Notes: Schema.optionalKey(NotesSchema),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = AnswerReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why the question is not applicable to your workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'An answer of the question.' })

export type AnswerSchema = Schema.Schema.Type<typeof AnswerSchema>

export const GetAnswerOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Answer: Schema.optionalKey(AnswerSchema),
}).annotate({ description: 'Output of a get answer call.' })

export type GetAnswerOutputSchema = Schema.Schema.Type<typeof GetAnswerOutputSchema>

export const MetricTypeSchema = Schema.Literal('WORKLOAD')

export type MetricTypeSchema = Schema.Schema.Type<typeof MetricTypeSchema>

export const CountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'A non-negative integer that denotes how many.' })

export type CountSchema = Schema.Schema.Type<typeof CountSchema>

export const RiskCountsSchema = Schema.Record(Schema.String, CountSchema).annotate({
  description: 'A map from risk names to the count of how many questions have that rating.',
})

export type RiskCountsSchema = Schema.Schema.Type<typeof RiskCountsSchema>

export const WorkloadNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
})

export type WorkloadNameSchema = Schema.Schema.Type<typeof WorkloadNameSchema>

export const TimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'The date and time recorded.' })

export type TimestampSchema = Schema.Schema.Type<typeof TimestampSchema>

export const BestPracticeSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  ChoiceTitle: Schema.optionalKey(ChoiceTitleSchema),
}).annotate({
  description:
    'A best practice, or question choice, that has been identified as a risk in this question.',
})

export type BestPracticeSchema = Schema.Schema.Type<typeof BestPracticeSchema>

export const BestPracticesSchema = Schema.Array(BestPracticeSchema)

export type BestPracticesSchema = Schema.Schema.Type<typeof BestPracticesSchema>

export const QuestionMetricSchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  Risk: Schema.optionalKey(RiskSchema),
  BestPractices: Schema.optionalKey(
    (() => {
      const M0 = BestPracticesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The best practices, or choices, that have been identified as contributing to risk in a question.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A metric for a particular question in the pillar. ' })

export type QuestionMetricSchema = Schema.Schema.Type<typeof QuestionMetricSchema>

export const QuestionMetricsSchema = Schema.Array(QuestionMetricSchema)

export type QuestionMetricsSchema = Schema.Schema.Type<typeof QuestionMetricsSchema>

export const PillarMetricSchema = Schema.Struct({
  PillarId: Schema.optionalKey(PillarIdSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  Questions: Schema.optionalKey(
    (() => {
      const M0 = QuestionMetricsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The questions that have been identified as risks in the pillar.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A metric for a particular pillar in a lens.' })

export type PillarMetricSchema = Schema.Schema.Type<typeof PillarMetricSchema>

export const PillarMetricsSchema = Schema.Array(PillarMetricSchema)

export type PillarMetricsSchema = Schema.Schema.Type<typeof PillarMetricsSchema>

export const LensMetricSchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The lens ARN.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Pillars: Schema.optionalKey(
    (() => {
      const M0 = PillarMetricsSchema
      const M1 = Schema.Unknown.annotate({ description: 'The metrics for the pillars in a lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
}).annotate({ description: 'A metric for a particular lens in a workload.' })

export type LensMetricSchema = Schema.Schema.Type<typeof LensMetricSchema>

export const LensMetricsSchema = Schema.Array(LensMetricSchema)

export type LensMetricsSchema = Schema.Schema.Type<typeof LensMetricsSchema>

export const LensesAppliedCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

export type LensesAppliedCountSchema = Schema.Schema.Type<typeof LensesAppliedCountSchema>

export const ConsolidatedReportMetricSchema = Schema.Struct({
  MetricType: Schema.optionalKey(
    (() => {
      const M0 = MetricTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The metric type of a metric in the consolidated report. Currently only WORKLOAD metric types are supported.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  Lenses: Schema.optionalKey(
    (() => {
      const M0 = LensMetricsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The metrics for the lenses in the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensesAppliedCount: Schema.optionalKey(
    (() => {
      const M0 = LensesAppliedCountSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The total number of lenses applied to the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A metric that contributes to the consolidated report.' })

export type ConsolidatedReportMetricSchema = Schema.Schema.Type<
  typeof ConsolidatedReportMetricSchema
>

export const ConsolidatedReportMetricsSchema = Schema.Array(ConsolidatedReportMetricSchema)

export type ConsolidatedReportMetricsSchema = Schema.Schema.Type<
  typeof ConsolidatedReportMetricsSchema
>

export const NextTokenSchema = Schema.String.annotate({
  description: 'The token to use to retrieve the next set of results.',
})

export type NextTokenSchema = Schema.Schema.Type<typeof NextTokenSchema>

export const Base64StringSchema = Schema.String.annotate({
  description:
    '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
})

export type Base64StringSchema = Schema.Schema.Type<typeof Base64StringSchema>

export const GetConsolidatedReportOutputSchema = Schema.Struct({
  Metrics: Schema.optionalKey(
    (() => {
      const M0 = ConsolidatedReportMetricsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextToken: Schema.optionalKey(NextTokenSchema),
  Base64String: Schema.optionalKey(Base64StringSchema),
})

export type GetConsolidatedReportOutputSchema = Schema.Schema.Type<
  typeof GetConsolidatedReportOutputSchema
>

export const LensNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ description: 'The full name of the lens.' })

export type LensNameSchema = Schema.Schema.Type<typeof LensNameSchema>

export const LensDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'The description of the lens.' })

export type LensDescriptionSchema = Schema.Schema.Type<typeof LensDescriptionSchema>

export const LensOwnerSchema = Schema.String

export type LensOwnerSchema = Schema.Schema.Type<typeof LensOwnerSchema>

export const ShareInvitationIdSchema = Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/))

export type ShareInvitationIdSchema = Schema.Schema.Type<typeof ShareInvitationIdSchema>

export const TagMapSchema = Schema.Record(Schema.String, TagValueSchema)

export type TagMapSchema = Schema.Schema.Type<typeof TagMapSchema>

export const LensSchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN of a lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of a lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Name: Schema.optionalKey(LensNameSchema),
  Description: Schema.optionalKey(LensDescriptionSchema),
  Owner: Schema.optionalKey(
    (() => {
      const M0 = LensOwnerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Web Services account ID that owns the lens.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ShareInvitationId: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID assigned to the share invitation.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags assigned to the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A lens return object.' })

export type LensSchema = Schema.Schema.Type<typeof LensSchema>

export const GetLensOutputSchema = Schema.Struct({
  Lens: Schema.optionalKey(
    (() => {
      const M0 = LensSchema
      const M1 = Schema.Unknown.annotate({ description: 'A lens return object.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type GetLensOutputSchema = Schema.Schema.Type<typeof GetLensOutputSchema>

export const LensStatusSchema = Schema.Literals([
  'CURRENT',
  'NOT_CURRENT',
  'DEPRECATED',
  'DELETED',
  'UNSHARED',
])

export type LensStatusSchema = Schema.Schema.Type<typeof LensStatusSchema>

export const PillarNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ description: 'The name of the pillar.' })

export type PillarNameSchema = Schema.Schema.Type<typeof PillarNameSchema>

export const PillarReviewSummarySchema = Schema.Struct({
  PillarId: Schema.optionalKey(PillarIdSchema),
  PillarName: Schema.optionalKey(PillarNameSchema),
  Notes: Schema.optionalKey(NotesSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
}).annotate({ description: 'A pillar review summary of a lens review.' })

export type PillarReviewSummarySchema = Schema.Schema.Type<typeof PillarReviewSummarySchema>

export const PillarReviewSummariesSchema = Schema.Array(PillarReviewSummarySchema).annotate({
  description: 'List of pillar review summaries of lens review in a workload.',
})

export type PillarReviewSummariesSchema = Schema.Schema.Type<typeof PillarReviewSummariesSchema>

export const LensReviewSchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensName: Schema.optionalKey(LensNameSchema),
  LensStatus: Schema.optionalKey(
    (() => {
      const M0 = LensStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PillarReviewSummaries: Schema.optionalKey(PillarReviewSummariesSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  Notes: Schema.optionalKey(NotesSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'A lens review of a question.' })

export type LensReviewSchema = Schema.Schema.Type<typeof LensReviewSchema>

export const GetLensReviewOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReview: Schema.optionalKey(LensReviewSchema),
}).annotate({ description: 'Output of a get lens review call.' })

export type GetLensReviewOutputSchema = Schema.Schema.Type<typeof GetLensReviewOutputSchema>

export const LensReviewReportSchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Base64String: Schema.optionalKey(Base64StringSchema),
}).annotate({ description: 'A report of a lens review.' })

export type LensReviewReportSchema = Schema.Schema.Type<typeof LensReviewReportSchema>

export const GetLensReviewReportOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReviewReport: Schema.optionalKey(LensReviewReportSchema),
}).annotate({ description: 'Output of a get lens review report call.' })

export type GetLensReviewReportOutputSchema = Schema.Schema.Type<
  typeof GetLensReviewReportOutputSchema
>

export const DifferenceStatusSchema = Schema.Literals(['UPDATED', 'NEW', 'DELETED'])

export type DifferenceStatusSchema = Schema.Schema.Type<typeof DifferenceStatusSchema>

export const QuestionDifferenceSchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  QuestionTitle: Schema.optionalKey(QuestionTitleSchema),
  DifferenceStatus: Schema.optionalKey(
    (() => {
      const M0 = DifferenceStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates the type of change to the question.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A question difference return object.' })

export type QuestionDifferenceSchema = Schema.Schema.Type<typeof QuestionDifferenceSchema>

export const QuestionDifferencesSchema = Schema.Array(QuestionDifferenceSchema)

export type QuestionDifferencesSchema = Schema.Schema.Type<typeof QuestionDifferencesSchema>

export const PillarDifferenceSchema = Schema.Struct({
  PillarId: Schema.optionalKey(PillarIdSchema),
  PillarName: Schema.optionalKey(PillarNameSchema),
  DifferenceStatus: Schema.optionalKey(
    (() => {
      const M0 = DifferenceStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates the type of change to the pillar.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  QuestionDifferences: Schema.optionalKey(
    (() => {
      const M0 = QuestionDifferencesSchema
      const M1 = Schema.Unknown.annotate({ description: 'List of question differences.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A pillar difference return object.' })

export type PillarDifferenceSchema = Schema.Schema.Type<typeof PillarDifferenceSchema>

export const PillarDifferencesSchema = Schema.Array(PillarDifferenceSchema)

export type PillarDifferencesSchema = Schema.Schema.Type<typeof PillarDifferencesSchema>

export const VersionDifferencesSchema = Schema.Struct({
  PillarDifferences: Schema.optionalKey(
    (() => {
      const M0 = PillarDifferencesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The differences between the base and latest versions of the lens.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The differences between the base and latest versions of the lens.' })

export type VersionDifferencesSchema = Schema.Schema.Type<typeof VersionDifferencesSchema>

export const GetLensVersionDifferenceOutputSchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  BaseLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The base version of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TargetLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The target lens version for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LatestLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The latest version of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  VersionDifferences: Schema.optionalKey(VersionDifferencesSchema),
})

export type GetLensVersionDifferenceOutputSchema = Schema.Schema.Type<
  typeof GetLensVersionDifferenceOutputSchema
>

export const MilestoneNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
})

export type MilestoneNameSchema = Schema.Schema.Type<typeof MilestoneNameSchema>

export const WorkloadDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
).annotate({ description: 'The description for the workload.' })

export type WorkloadDescriptionSchema = Schema.Schema.Type<typeof WorkloadDescriptionSchema>

export const WorkloadEnvironmentSchema = Schema.Literals(['PRODUCTION', 'PREPRODUCTION']).annotate({
  description: 'The environment for the workload.',
})

export type WorkloadEnvironmentSchema = Schema.Schema.Type<typeof WorkloadEnvironmentSchema>

export const WorkloadAccountIdsSchema = Schema.Array(AwsAccountIdSchema)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'The list of Amazon Web Services account IDs associated with the workload.',
  })

export type WorkloadAccountIdsSchema = Schema.Schema.Type<typeof WorkloadAccountIdsSchema>

export const WorkloadAwsRegionsSchema = Schema.Array(AwsRegionSchema)
  .check(Schema.isMaxLength(50))
  .annotate({
    description:
      'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
  })

export type WorkloadAwsRegionsSchema = Schema.Schema.Type<typeof WorkloadAwsRegionsSchema>

export const WorkloadNonAwsRegionsSchema = Schema.Array(WorkloadNonAwsRegionSchema)
  .check(Schema.isMaxLength(5))
  .annotate({
    description: ' The list of non-Amazon Web Services Regions associated with the workload.',
  })

export type WorkloadNonAwsRegionsSchema = Schema.Schema.Type<typeof WorkloadNonAwsRegionsSchema>

export const WorkloadArchitecturalDesignSchema = Schema.String.check(
  Schema.isPattern(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ description: 'The URL of the architectural design for the workload.' })

export type WorkloadArchitecturalDesignSchema = Schema.Schema.Type<
  typeof WorkloadArchitecturalDesignSchema
>

export const WorkloadReviewOwnerSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({
  description:
    'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
})

export type WorkloadReviewOwnerSchema = Schema.Schema.Type<typeof WorkloadReviewOwnerSchema>

export const IsReviewOwnerUpdateAcknowledgedSchema = Schema.Boolean

export type IsReviewOwnerUpdateAcknowledgedSchema = Schema.Schema.Type<
  typeof IsReviewOwnerUpdateAcknowledgedSchema
>

export const WorkloadIndustryTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
})

export type WorkloadIndustryTypeSchema = Schema.Schema.Type<typeof WorkloadIndustryTypeSchema>

export const WorkloadIndustrySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({ description: 'The industry for the workload.' })

export type WorkloadIndustrySchema = Schema.Schema.Type<typeof WorkloadIndustrySchema>

export const WorkloadImprovementStatusSchema = Schema.Literals([
  'NOT_APPLICABLE',
  'NOT_STARTED',
  'IN_PROGRESS',
  'COMPLETE',
  'RISK_ACKNOWLEDGED',
]).annotate({ description: 'The improvement status for a workload.' })

export type WorkloadImprovementStatusSchema = Schema.Schema.Type<
  typeof WorkloadImprovementStatusSchema
>

export const WorkloadPillarPrioritiesSchema = Schema.Array(PillarIdSchema).annotate({
  description:
    'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
})

export type WorkloadPillarPrioritiesSchema = Schema.Schema.Type<
  typeof WorkloadPillarPrioritiesSchema
>

export const WorkloadLensesSchema = Schema.Array(LensAliasSchema).annotate({
  description:
    'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
})

export type WorkloadLensesSchema = Schema.Schema.Type<typeof WorkloadLensesSchema>

export const WorkloadDiscoveryConfigSchema = Schema.Struct({
  TrustedAdvisorIntegrationStatus: Schema.optionalKey(
    (() => {
      const M0 = TrustedAdvisorIntegrationStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Discovery integration status in respect to Trusted Advisor for the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Discovery configuration associated to the workload.' })

export type WorkloadDiscoveryConfigSchema = Schema.Schema.Type<typeof WorkloadDiscoveryConfigSchema>

export const WorkloadApplicationsSchema = Schema.Array(ApplicationArnSchema).check(
  Schema.isMaxLength(1),
)

export type WorkloadApplicationsSchema = Schema.Schema.Type<typeof WorkloadApplicationsSchema>

export const WorkloadSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  Description: Schema.optionalKey(WorkloadDescriptionSchema),
  Environment: Schema.optionalKey(WorkloadEnvironmentSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  AccountIds: Schema.optionalKey(WorkloadAccountIdsSchema),
  AwsRegions: Schema.optionalKey(WorkloadAwsRegionsSchema),
  NonAwsRegions: Schema.optionalKey(WorkloadNonAwsRegionsSchema),
  ArchitecturalDesign: Schema.optionalKey(WorkloadArchitecturalDesignSchema),
  ReviewOwner: Schema.optionalKey(WorkloadReviewOwnerSchema),
  ReviewRestrictionDate: Schema.optionalKey(TimestampSchema),
  IsReviewOwnerUpdateAcknowledged: Schema.optionalKey(
    (() => {
      const M0 = IsReviewOwnerUpdateAcknowledgedSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IndustryType: Schema.optionalKey(WorkloadIndustryTypeSchema),
  Industry: Schema.optionalKey(WorkloadIndustrySchema),
  Notes: Schema.optionalKey(NotesSchema),
  ImprovementStatus: Schema.optionalKey(WorkloadImprovementStatusSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  PillarPriorities: Schema.optionalKey(WorkloadPillarPrioritiesSchema),
  Lenses: Schema.optionalKey(WorkloadLensesSchema),
  Owner: Schema.optionalKey(AwsAccountIdSchema),
  ShareInvitationId: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID assigned to the share invitation.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags associated with the workload.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  DiscoveryConfig: Schema.optionalKey(
    (() => {
      const M0 = WorkloadDiscoveryConfigSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Discovery configuration associated to the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Applications: Schema.optionalKey(
    (() => {
      const M0 = WorkloadApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of AppRegistry application ARNs associated to the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A workload return object.' })

export type WorkloadSchema = Schema.Schema.Type<typeof WorkloadSchema>

export const MilestoneSchema = Schema.Struct({
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  MilestoneName: Schema.optionalKey(MilestoneNameSchema),
  RecordedAt: Schema.optionalKey(TimestampSchema),
  Workload: Schema.optionalKey(WorkloadSchema),
}).annotate({ description: 'A milestone return object.' })

export type MilestoneSchema = Schema.Schema.Type<typeof MilestoneSchema>

export const GetMilestoneOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  Milestone: Schema.optionalKey(MilestoneSchema),
}).annotate({ description: 'Output of a get milestone call.' })

export type GetMilestoneOutputSchema = Schema.Schema.Type<typeof GetMilestoneOutputSchema>

export const GetWorkloadOutputSchema = Schema.Struct({
  Workload: Schema.optionalKey(WorkloadSchema),
}).annotate({ description: 'Output of a get workload call.' })

export type GetWorkloadOutputSchema = Schema.Schema.Type<typeof GetWorkloadOutputSchema>

export const ImportLensStatusSchema = Schema.Literals(['IN_PROGRESS', 'COMPLETE', 'ERROR'])

export type ImportLensStatusSchema = Schema.Schema.Type<typeof ImportLensStatusSchema>

export const ImportLensOutputSchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN for the lens that was created or updated.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Status: Schema.optionalKey(
    (() => {
      const M0 = ImportLensStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the imported lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ImportLensOutputSchema = Schema.Schema.Type<typeof ImportLensOutputSchema>

export const ChoiceAnswerSummarySchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Status: Schema.optionalKey(
    (() => {
      const M0 = ChoiceStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of a choice.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Reason: Schema.optionalKey(
    (() => {
      const M0 = ChoiceReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a choice is non-applicable to a question in your workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description: 'A choice summary that has been answered on a question in your workload.',
})

export type ChoiceAnswerSummarySchema = Schema.Schema.Type<typeof ChoiceAnswerSummarySchema>

export const ChoiceAnswerSummariesSchema = Schema.Array(ChoiceAnswerSummarySchema)

export type ChoiceAnswerSummariesSchema = Schema.Schema.Type<typeof ChoiceAnswerSummariesSchema>

export const AnswerSummarySchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionTitle: Schema.optionalKey(QuestionTitleSchema),
  Choices: Schema.optionalKey(ChoicesSchema),
  SelectedChoices: Schema.optionalKey(SelectedChoicesSchema),
  ChoiceAnswerSummaries: Schema.optionalKey(
    (() => {
      const M0 = ChoiceAnswerSummariesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A list of selected choices to a question in your workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IsApplicable: Schema.optionalKey(IsApplicableSchema),
  Risk: Schema.optionalKey(RiskSchema),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = AnswerReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a choice is non-applicable to a question in your workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'An answer summary of a lens review in a workload.' })

export type AnswerSummarySchema = Schema.Schema.Type<typeof AnswerSummarySchema>

export const AnswerSummariesSchema = Schema.Array(AnswerSummarySchema).annotate({
  description: 'List of answer summaries of lens review in a workload.',
})

export type AnswerSummariesSchema = Schema.Schema.Type<typeof AnswerSummariesSchema>

export const ListAnswersOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AnswerSummaries: Schema.optionalKey(AnswerSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list answers call.' })

export type ListAnswersOutputSchema = Schema.Schema.Type<typeof ListAnswersOutputSchema>

export const CheckIdSchema = Schema.String

export type CheckIdSchema = Schema.Schema.Type<typeof CheckIdSchema>

export const CheckNameSchema = Schema.String

export type CheckNameSchema = Schema.Schema.Type<typeof CheckNameSchema>

export const CheckDescriptionSchema = Schema.String

export type CheckDescriptionSchema = Schema.Schema.Type<typeof CheckDescriptionSchema>

export const CheckProviderSchema = Schema.Literal('TRUSTED_ADVISOR')

export type CheckProviderSchema = Schema.Schema.Type<typeof CheckProviderSchema>

export const CheckStatusSchema = Schema.Literals([
  'OKAY',
  'WARNING',
  'ERROR',
  'NOT_AVAILABLE',
  'FETCH_FAILED',
])

export type CheckStatusSchema = Schema.Schema.Type<typeof CheckStatusSchema>

export const FlaggedResourcesSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(9999),
)

export type FlaggedResourcesSchema = Schema.Schema.Type<typeof FlaggedResourcesSchema>

export const CheckFailureReasonSchema = Schema.Literals([
  'ASSUME_ROLE_ERROR',
  'ACCESS_DENIED',
  'UNKNOWN_ERROR',
  'PREMIUM_SUPPORT_REQUIRED',
])

export type CheckFailureReasonSchema = Schema.Schema.Type<typeof CheckFailureReasonSchema>

export const CheckDetailSchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = CheckIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check ID.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = CheckNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check name.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = CheckDescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check description.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Provider: Schema.optionalKey(
    (() => {
      const M0 = CheckProviderSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Provider of the check related to the best practice.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Well-Architected Lens ARN associated to the check.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Status: Schema.optionalKey(
    (() => {
      const M0 = CheckStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'Status associated to the check.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AccountId: Schema.optionalKey(AwsAccountIdSchema),
  FlaggedResources: Schema.optionalKey(
    (() => {
      const M0 = FlaggedResourcesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Count of flagged resources associated to the check.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Reason: Schema.optionalKey(
    (() => {
      const M0 = CheckFailureReasonSchema
      const M1 = Schema.Unknown.annotate({ description: 'Reason associated to the check.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UpdatedAt: Schema.optionalKey(TimestampSchema),
}).annotate({
  description:
    'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
})

export type CheckDetailSchema = Schema.Schema.Type<typeof CheckDetailSchema>

export const CheckDetailsSchema = Schema.Array(CheckDetailSchema)

export type CheckDetailsSchema = Schema.Schema.Type<typeof CheckDetailsSchema>

export const ListCheckDetailsOutputSchema = Schema.Struct({
  CheckDetails: Schema.optionalKey(
    (() => {
      const M0 = CheckDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextToken: Schema.optionalKey(NextTokenSchema),
})

export type ListCheckDetailsOutputSchema = Schema.Schema.Type<typeof ListCheckDetailsOutputSchema>

export const CheckStatusCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(101),
)

export type CheckStatusCountSchema = Schema.Schema.Type<typeof CheckStatusCountSchema>

export const AccountSummarySchema = Schema.Record(Schema.String, CheckStatusCountSchema).annotate({
  description:
    'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
})

export type AccountSummarySchema = Schema.Schema.Type<typeof AccountSummarySchema>

export const CheckSummarySchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = CheckIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check ID.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = CheckNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check name.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Provider: Schema.optionalKey(
    (() => {
      const M0 = CheckProviderSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Provider of the check related to the best practice.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = CheckDescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check description.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Well-Architected Lens ARN associated to the check.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Status: Schema.optionalKey(
    (() => {
      const M0 = CheckStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'Status associated to the check.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AccountSummary: Schema.optionalKey(
    (() => {
      const M0 = AccountSummarySchema
      const M1 = Schema.Unknown.annotate({
        description: 'Account summary associated to the check.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Trusted Advisor check summary.' })

export type CheckSummarySchema = Schema.Schema.Type<typeof CheckSummarySchema>

export const CheckSummariesSchema = Schema.Array(CheckSummarySchema)

export type CheckSummariesSchema = Schema.Schema.Type<typeof CheckSummariesSchema>

export const ListCheckSummariesOutputSchema = Schema.Struct({
  CheckSummaries: Schema.optionalKey(
    (() => {
      const M0 = CheckSummariesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of Trusted Advisor summaries related to the Well-Architected best practice.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextToken: Schema.optionalKey(NextTokenSchema),
})

export type ListCheckSummariesOutputSchema = Schema.Schema.Type<
  typeof ListCheckSummariesOutputSchema
>

export const ChoiceImprovementPlanSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  DisplayText: Schema.optionalKey(
    (() => {
      const M0 = DisplayTextSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The display text for the improvement plan.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ImprovementPlanUrl: Schema.optionalKey(ImprovementPlanUrlSchema),
}).annotate({ description: 'The choice level improvement plan.' })

export type ChoiceImprovementPlanSchema = Schema.Schema.Type<typeof ChoiceImprovementPlanSchema>

export const ChoiceImprovementPlansSchema = Schema.Array(ChoiceImprovementPlanSchema)

export type ChoiceImprovementPlansSchema = Schema.Schema.Type<typeof ChoiceImprovementPlansSchema>

export const ImprovementSummarySchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionTitle: Schema.optionalKey(QuestionTitleSchema),
  Risk: Schema.optionalKey(RiskSchema),
  ImprovementPlanUrl: Schema.optionalKey(ImprovementPlanUrlSchema),
  ImprovementPlans: Schema.optionalKey(
    (() => {
      const M0 = ChoiceImprovementPlansSchema
      const M1 = Schema.Unknown.annotate({ description: 'The improvement plan details.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'An improvement summary of a lens review in a workload.' })

export type ImprovementSummarySchema = Schema.Schema.Type<typeof ImprovementSummarySchema>

export const ImprovementSummariesSchema = Schema.Array(ImprovementSummarySchema).annotate({
  description: 'List of improvement summaries of lens review in a workload.',
})

export type ImprovementSummariesSchema = Schema.Schema.Type<typeof ImprovementSummariesSchema>

export const ListLensReviewImprovementsOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ImprovementSummaries: Schema.optionalKey(ImprovementSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list lens review improvements call.' })

export type ListLensReviewImprovementsOutputSchema = Schema.Schema.Type<
  typeof ListLensReviewImprovementsOutputSchema
>

export const LensReviewSummarySchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensName: Schema.optionalKey(LensNameSchema),
  LensStatus: Schema.optionalKey(
    (() => {
      const M0 = LensStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
}).annotate({ description: 'A lens review summary of a workload.' })

export type LensReviewSummarySchema = Schema.Schema.Type<typeof LensReviewSummarySchema>

export const LensReviewSummariesSchema = Schema.Array(LensReviewSummarySchema).annotate({
  description: 'List of lens summaries of lens reviews of a workload.',
})

export type LensReviewSummariesSchema = Schema.Schema.Type<typeof LensReviewSummariesSchema>

export const ListLensReviewsOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReviewSummaries: Schema.optionalKey(LensReviewSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list lens reviews call.' })

export type ListLensReviewsOutputSchema = Schema.Schema.Type<typeof ListLensReviewsOutputSchema>

export const SharedWithSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 12, {
    expected: 'a string of at least 12 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({
  description:
    'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
})

export type SharedWithSchema = Schema.Schema.Type<typeof SharedWithSchema>

export const ShareStatusSchema = Schema.Literals([
  'ACCEPTED',
  'REJECTED',
  'PENDING',
  'REVOKED',
  'EXPIRED',
  'ASSOCIATING',
  'ASSOCIATED',
  'FAILED',
]).annotate({ description: 'The status of a workload share.' })

export type ShareStatusSchema = Schema.Schema.Type<typeof ShareStatusSchema>

export const StatusMessageSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
)

export type StatusMessageSchema = Schema.Schema.Type<typeof StatusMessageSchema>

export const LensShareSummarySchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  Status: Schema.optionalKey(ShareStatusSchema),
  StatusMessage: Schema.optionalKey(
    (() => {
      const M0 = StatusMessageSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Optional message to compliment the Status field.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A lens share summary return object.' })

export type LensShareSummarySchema = Schema.Schema.Type<typeof LensShareSummarySchema>

export const LensShareSummariesSchema = Schema.Array(LensShareSummarySchema)

export type LensShareSummariesSchema = Schema.Schema.Type<typeof LensShareSummariesSchema>

export const ListLensSharesOutputSchema = Schema.Struct({
  LensShareSummaries: Schema.optionalKey(
    (() => {
      const M0 = LensShareSummariesSchema
      const M1 = Schema.Unknown.annotate({ description: 'A list of lens share summaries.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextToken: Schema.optionalKey(NextTokenSchema),
})

export type ListLensSharesOutputSchema = Schema.Schema.Type<typeof ListLensSharesOutputSchema>

export const LensTypeSchema = Schema.Literals(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF'])

export type LensTypeSchema = Schema.Schema.Type<typeof LensTypeSchema>

export const LensSummarySchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensName: Schema.optionalKey(LensNameSchema),
  LensType: Schema.optionalKey(
    (() => {
      const M0 = LensTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The type of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Description: Schema.optionalKey(LensDescriptionSchema),
  CreatedAt: Schema.optionalKey(TimestampSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Owner: Schema.optionalKey(AwsAccountIdSchema),
  LensStatus: Schema.optionalKey(
    (() => {
      const M0 = LensStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A lens summary of a lens.' })

export type LensSummarySchema = Schema.Schema.Type<typeof LensSummarySchema>

export const LensSummariesSchema = Schema.Array(LensSummarySchema).annotate({
  description: 'List of lens summaries of available lenses.',
})

export type LensSummariesSchema = Schema.Schema.Type<typeof LensSummariesSchema>

export const ListLensesOutputSchema = Schema.Struct({
  LensSummaries: Schema.optionalKey(LensSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list lenses call.' })

export type ListLensesOutputSchema = Schema.Schema.Type<typeof ListLensesOutputSchema>

export const WorkloadSummarySchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  Owner: Schema.optionalKey(AwsAccountIdSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  Lenses: Schema.optionalKey(WorkloadLensesSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  ImprovementStatus: Schema.optionalKey(WorkloadImprovementStatusSchema),
}).annotate({ description: 'A workload summary return object.' })

export type WorkloadSummarySchema = Schema.Schema.Type<typeof WorkloadSummarySchema>

export const MilestoneSummarySchema = Schema.Struct({
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  MilestoneName: Schema.optionalKey(MilestoneNameSchema),
  RecordedAt: Schema.optionalKey(TimestampSchema),
  WorkloadSummary: Schema.optionalKey(WorkloadSummarySchema),
}).annotate({ description: 'A milestone summary return object.' })

export type MilestoneSummarySchema = Schema.Schema.Type<typeof MilestoneSummarySchema>

export const MilestoneSummariesSchema = Schema.Array(MilestoneSummarySchema).annotate({
  description: 'A list of milestone summaries.',
})

export type MilestoneSummariesSchema = Schema.Schema.Type<typeof MilestoneSummariesSchema>

export const ListMilestonesOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneSummaries: Schema.optionalKey(MilestoneSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list milestones call.' })

export type ListMilestonesOutputSchema = Schema.Schema.Type<typeof ListMilestonesOutputSchema>

export const NotificationTypeSchema = Schema.Literals([
  'LENS_VERSION_UPGRADED',
  'LENS_VERSION_DEPRECATED',
])

export type NotificationTypeSchema = Schema.Schema.Type<typeof NotificationTypeSchema>

export const LensUpgradeSummarySchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  CurrentLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The current version of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LatestLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The latest version of the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Lens upgrade summary return object.' })

export type LensUpgradeSummarySchema = Schema.Schema.Type<typeof LensUpgradeSummarySchema>

export const NotificationSummarySchema = Schema.Struct({
  Type: Schema.optionalKey(
    (() => {
      const M0 = NotificationTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The type of notification.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LensUpgradeSummary: Schema.optionalKey(
    (() => {
      const M0 = LensUpgradeSummarySchema
      const M1 = Schema.Unknown.annotate({ description: 'Summary of lens upgrade.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A notification summary return object.' })

export type NotificationSummarySchema = Schema.Schema.Type<typeof NotificationSummarySchema>

export const NotificationSummariesSchema = Schema.Array(NotificationSummarySchema)

export type NotificationSummariesSchema = Schema.Schema.Type<typeof NotificationSummariesSchema>

export const ListNotificationsOutputSchema = Schema.Struct({
  NotificationSummaries: Schema.optionalKey(
    (() => {
      const M0 = NotificationSummariesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of lens notification summaries in a workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextToken: Schema.optionalKey(NextTokenSchema),
})

export type ListNotificationsOutputSchema = Schema.Schema.Type<typeof ListNotificationsOutputSchema>

export const PermissionTypeSchema = Schema.Literals(['READONLY', 'CONTRIBUTOR']).annotate({
  description: 'Permission granted on a workload share.',
})

export type PermissionTypeSchema = Schema.Schema.Type<typeof PermissionTypeSchema>

export const ShareResourceTypeSchema = Schema.Literals(['WORKLOAD', 'LENS'])

export type ShareResourceTypeSchema = Schema.Schema.Type<typeof ShareResourceTypeSchema>

export const ShareInvitationSummarySchema = Schema.Struct({
  ShareInvitationId: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID assigned to the share invitation.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SharedBy: Schema.optionalKey(AwsAccountIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  PermissionType: Schema.optionalKey(PermissionTypeSchema),
  ShareResourceType: Schema.optionalKey(
    (() => {
      const M0 = ShareResourceTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The resource type of the share invitation.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensName: Schema.optionalKey(LensNameSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A share invitation summary return object.' })

export type ShareInvitationSummarySchema = Schema.Schema.Type<typeof ShareInvitationSummarySchema>

export const ShareInvitationSummariesSchema = Schema.Array(ShareInvitationSummarySchema)

export type ShareInvitationSummariesSchema = Schema.Schema.Type<
  typeof ShareInvitationSummariesSchema
>

export const ListShareInvitationsOutputSchema = Schema.Struct({
  ShareInvitationSummaries: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationSummariesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of share invitation summaries in a workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Input for List Share Invitations' })

export type ListShareInvitationsOutputSchema = Schema.Schema.Type<
  typeof ListShareInvitationsOutputSchema
>

export const ListTagsForResourceOutputSchema = Schema.Struct({
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags for the resource.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ListTagsForResourceOutputSchema = Schema.Schema.Type<
  typeof ListTagsForResourceOutputSchema
>

export const WorkloadShareSummarySchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  PermissionType: Schema.optionalKey(PermissionTypeSchema),
  Status: Schema.optionalKey(ShareStatusSchema),
  StatusMessage: Schema.optionalKey(
    (() => {
      const M0 = StatusMessageSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Optional message to compliment the Status field.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A workload share summary return object.' })

export type WorkloadShareSummarySchema = Schema.Schema.Type<typeof WorkloadShareSummarySchema>

export const WorkloadShareSummariesSchema = Schema.Array(WorkloadShareSummarySchema).annotate({
  description: 'A list of workload share summaries.',
})

export type WorkloadShareSummariesSchema = Schema.Schema.Type<typeof WorkloadShareSummariesSchema>

export const ListWorkloadSharesOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadShareSummaries: Schema.optionalKey(WorkloadShareSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Input for List Workload Share' })

export type ListWorkloadSharesOutputSchema = Schema.Schema.Type<
  typeof ListWorkloadSharesOutputSchema
>

export const WorkloadSummariesSchema = Schema.Array(WorkloadSummarySchema).annotate({
  description: 'A list of workload summaries.',
})

export type WorkloadSummariesSchema = Schema.Schema.Type<typeof WorkloadSummariesSchema>

export const ListWorkloadsOutputSchema = Schema.Struct({
  WorkloadSummaries: Schema.optionalKey(WorkloadSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list workloads call.' })

export type ListWorkloadsOutputSchema = Schema.Schema.Type<typeof ListWorkloadsOutputSchema>

export const TagResourceOutputSchema = Schema.Struct({})

export type TagResourceOutputSchema = Schema.Schema.Type<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = Schema.Struct({})

export type UntagResourceOutputSchema = Schema.Schema.Type<typeof UntagResourceOutputSchema>

export const TagKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type TagKeySchema = Schema.Schema.Type<typeof TagKeySchema>

export const UpdateAnswerOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Answer: Schema.optionalKey(AnswerSchema),
}).annotate({ description: 'Output of a update answer call.' })

export type UpdateAnswerOutputSchema = Schema.Schema.Type<typeof UpdateAnswerOutputSchema>

export const ChoiceUpdateSchema = Schema.Struct({
  Status: (() => {
    const M0 = ChoiceStatusSchema
    const M1 = Schema.Unknown.annotate({ description: 'The status of a choice.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Reason: Schema.optionalKey(
    (() => {
      const M0 = ChoiceReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a choice is non-applicable to a question in your workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Notes: Schema.optionalKey(
    (() => {
      const M0 = ChoiceNotesSchema
      const M1 = Schema.Unknown.annotate({ description: 'The notes associated with a choice.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'A list of choices to be updated.' })

export type ChoiceUpdateSchema = Schema.Schema.Type<typeof ChoiceUpdateSchema>

export const UpdateLensReviewOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensReview: Schema.optionalKey(LensReviewSchema),
}).annotate({ description: 'Output of a update lens review call.' })

export type UpdateLensReviewOutputSchema = Schema.Schema.Type<typeof UpdateLensReviewOutputSchema>

export const ShareInvitationSchema = Schema.Struct({
  ShareInvitationId: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID assigned to the share invitation.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ShareResourceType: Schema.optionalKey(
    (() => {
      const M0 = ShareResourceTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The resource type of the share invitation.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The share invitation.' })

export type ShareInvitationSchema = Schema.Schema.Type<typeof ShareInvitationSchema>

export const UpdateShareInvitationOutputSchema = Schema.Struct({
  ShareInvitation: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The updated workload or custom lens share invitation.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type UpdateShareInvitationOutputSchema = Schema.Schema.Type<
  typeof UpdateShareInvitationOutputSchema
>

export const UpdateWorkloadOutputSchema = Schema.Struct({
  Workload: Schema.optionalKey(WorkloadSchema),
}).annotate({ description: 'Output of an update workload call.' })

export type UpdateWorkloadOutputSchema = Schema.Schema.Type<typeof UpdateWorkloadOutputSchema>

export const WorkloadShareSchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
  SharedBy: Schema.optionalKey(AwsAccountIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  PermissionType: Schema.optionalKey(PermissionTypeSchema),
  Status: Schema.optionalKey(ShareStatusSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
}).annotate({ description: 'A workload share return object.' })

export type WorkloadShareSchema = Schema.Schema.Type<typeof WorkloadShareSchema>

export const UpdateWorkloadShareOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadShare: Schema.optionalKey(WorkloadShareSchema),
}).annotate({ description: 'Input for Update Workload Share' })

export type UpdateWorkloadShareOutputSchema = Schema.Schema.Type<
  typeof UpdateWorkloadShareOutputSchema
>

export const LensAliasesSchema = Schema.Array(LensAliasSchema)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
  })

export type LensAliasesSchema = Schema.Schema.Type<typeof LensAliasesSchema>

export const AssociateLensesInputSchema = Schema.Struct({
  LensAliases: LensAliasesSchema,
}).annotate({ description: 'Input to associate lens reviews.' })

export type AssociateLensesInputSchema = Schema.Schema.Type<typeof AssociateLensesInputSchema>

export const ChoiceUpdatesSchema = Schema.Record(Schema.String, ChoiceUpdateSchema)

export type ChoiceUpdatesSchema = Schema.Schema.Type<typeof ChoiceUpdatesSchema>

export const ClientRequestTokenSchema = Schema.String.annotate({
  description:
    '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
})

export type ClientRequestTokenSchema = Schema.Schema.Type<typeof ClientRequestTokenSchema>

export const CreateLensShareInputSchema = Schema.Struct({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensShareInputSchema = Schema.Schema.Type<typeof CreateLensShareInputSchema>

export const IsMajorVersionSchema = Schema.Boolean

export type IsMajorVersionSchema = Schema.Schema.Type<typeof IsMajorVersionSchema>

export const CreateLensVersionInputSchema = Schema.Struct({
  LensVersion: (() => {
    const M0 = LensVersionSchema
    const M1 = Schema.Unknown.annotate({ description: 'The version of the lens being created.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IsMajorVersion: Schema.optionalKey(
    (() => {
      const M0 = IsMajorVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Set to true if this new major lens version.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensVersionInputSchema = Schema.Schema.Type<typeof CreateLensVersionInputSchema>

export const CreateMilestoneInputSchema = Schema.Struct({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).annotate({ description: 'Input for milestone creation.' })

export type CreateMilestoneInputSchema = Schema.Schema.Type<typeof CreateMilestoneInputSchema>

export const CreateWorkloadInputSchema = Schema.Struct({
  WorkloadName: WorkloadNameSchema,
  Description: WorkloadDescriptionSchema,
  Environment: WorkloadEnvironmentSchema,
  AccountIds: Schema.optionalKey(WorkloadAccountIdsSchema),
  AwsRegions: Schema.optionalKey(WorkloadAwsRegionsSchema),
  NonAwsRegions: Schema.optionalKey(WorkloadNonAwsRegionsSchema),
  PillarPriorities: Schema.optionalKey(WorkloadPillarPrioritiesSchema),
  ArchitecturalDesign: Schema.optionalKey(WorkloadArchitecturalDesignSchema),
  ReviewOwner: Schema.optionalKey(WorkloadReviewOwnerSchema),
  IndustryType: Schema.optionalKey(WorkloadIndustryTypeSchema),
  Industry: Schema.optionalKey(WorkloadIndustrySchema),
  Lenses: WorkloadLensesSchema,
  Notes: Schema.optionalKey(NotesSchema),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The tags to be associated with the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  DiscoveryConfig: Schema.optionalKey(
    (() => {
      const M0 = WorkloadDiscoveryConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Well-Architected discovery configuration settings associated to the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Applications: Schema.optionalKey(
    (() => {
      const M0 = WorkloadApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of AppRegistry application ARNs associated to the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Input for workload creation.' })

export type CreateWorkloadInputSchema = Schema.Schema.Type<typeof CreateWorkloadInputSchema>

export const CreateWorkloadShareInputSchema = Schema.Struct({
  SharedWith: SharedWithSchema,
  PermissionType: PermissionTypeSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).annotate({ description: 'Input for Create Workload Share' })

export type CreateWorkloadShareInputSchema = Schema.Schema.Type<
  typeof CreateWorkloadShareInputSchema
>

export const LensStatusTypeSchema = Schema.Literals(['ALL', 'DRAFT', 'PUBLISHED'])

export type LensStatusTypeSchema = Schema.Schema.Type<typeof LensStatusTypeSchema>

export const DeleteLensInputSchema = Schema.Struct({})

export type DeleteLensInputSchema = Schema.Schema.Type<typeof DeleteLensInputSchema>

export const DeleteLensShareInputSchema = Schema.Struct({})

export type DeleteLensShareInputSchema = Schema.Schema.Type<typeof DeleteLensShareInputSchema>

export const DeleteWorkloadInputSchema = Schema.Struct({}).annotate({
  description: 'Input for workload deletion.',
})

export type DeleteWorkloadInputSchema = Schema.Schema.Type<typeof DeleteWorkloadInputSchema>

export const DeleteWorkloadShareInputSchema = Schema.Struct({}).annotate({
  description: 'Input for Delete Workload Share',
})

export type DeleteWorkloadShareInputSchema = Schema.Schema.Type<
  typeof DeleteWorkloadShareInputSchema
>

export const DisassociateLensesInputSchema = Schema.Struct({
  LensAliases: LensAliasesSchema,
}).annotate({ description: 'Input to disassociate lens reviews.' })

export type DisassociateLensesInputSchema = Schema.Schema.Type<typeof DisassociateLensesInputSchema>

export const ExportLensInputSchema = Schema.Struct({})

export type ExportLensInputSchema = Schema.Schema.Type<typeof ExportLensInputSchema>

export const GetAnswerInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get answer.',
})

export type GetAnswerInputSchema = Schema.Schema.Type<typeof GetAnswerInputSchema>

export const ReportFormatSchema = Schema.Literals(['PDF', 'JSON'])

export type ReportFormatSchema = Schema.Schema.Type<typeof ReportFormatSchema>

export const IncludeSharedResourcesSchema = Schema.Boolean

export type IncludeSharedResourcesSchema = Schema.Schema.Type<typeof IncludeSharedResourcesSchema>

export const GetConsolidatedReportMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(15),
)

export type GetConsolidatedReportMaxResultsSchema = Schema.Schema.Type<
  typeof GetConsolidatedReportMaxResultsSchema
>

export const GetConsolidatedReportInputSchema = Schema.Struct({})

export type GetConsolidatedReportInputSchema = Schema.Schema.Type<
  typeof GetConsolidatedReportInputSchema
>

export const GetLensInputSchema = Schema.Struct({})

export type GetLensInputSchema = Schema.Schema.Type<typeof GetLensInputSchema>

export const GetLensReviewInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get lens review.',
})

export type GetLensReviewInputSchema = Schema.Schema.Type<typeof GetLensReviewInputSchema>

export const GetLensReviewReportInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get lens review report.',
})

export type GetLensReviewReportInputSchema = Schema.Schema.Type<
  typeof GetLensReviewReportInputSchema
>

export const GetLensVersionDifferenceInputSchema = Schema.Struct({})

export type GetLensVersionDifferenceInputSchema = Schema.Schema.Type<
  typeof GetLensVersionDifferenceInputSchema
>

export const GetMilestoneInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get a milestone.',
})

export type GetMilestoneInputSchema = Schema.Schema.Type<typeof GetMilestoneInputSchema>

export const GetWorkloadInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get a workload.',
})

export type GetWorkloadInputSchema = Schema.Schema.Type<typeof GetWorkloadInputSchema>

export const ImportLensInputSchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  JSONString: (() => {
    const M0 = LensJSONSchema
    const M1 = Schema.Unknown.annotate({ description: 'The JSON representation of a lens.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'Tags to associate to a lens.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ImportLensInputSchema = Schema.Schema.Type<typeof ImportLensInputSchema>

export const LensNamePrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)

export type LensNamePrefixSchema = Schema.Schema.Type<typeof LensNamePrefixSchema>

export const ListAnswersMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

export type ListAnswersMaxResultsSchema = Schema.Schema.Type<typeof ListAnswersMaxResultsSchema>

export const ListAnswersInputSchema = Schema.Struct({}).annotate({
  description: 'Input to list answers.',
})

export type ListAnswersInputSchema = Schema.Schema.Type<typeof ListAnswersInputSchema>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
).annotate({ description: 'The maximum number of results to return for this request.' })

export type MaxResultsSchema = Schema.Schema.Type<typeof MaxResultsSchema>

export const ListCheckDetailsInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(MaxResultsSchema),
  LensArn: (() => {
    const M0 = LensArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Well-Architected Lens ARN.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckDetailsInputSchema = Schema.Schema.Type<typeof ListCheckDetailsInputSchema>

export const ListCheckSummariesInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(MaxResultsSchema),
  LensArn: (() => {
    const M0 = LensArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Well-Architected Lens ARN.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
})

export type ListCheckSummariesInputSchema = Schema.Schema.Type<typeof ListCheckSummariesInputSchema>

export const ListLensReviewImprovementsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
)

export type ListLensReviewImprovementsMaxResultsSchema = Schema.Schema.Type<
  typeof ListLensReviewImprovementsMaxResultsSchema
>

export const ListLensReviewImprovementsInputSchema = Schema.Struct({}).annotate({
  description: 'Input to list lens review improvements.',
})

export type ListLensReviewImprovementsInputSchema = Schema.Schema.Type<
  typeof ListLensReviewImprovementsInputSchema
>

export const ListLensReviewsInputSchema = Schema.Struct({}).annotate({
  description: 'Input to list lens reviews.',
})

export type ListLensReviewsInputSchema = Schema.Schema.Type<typeof ListLensReviewsInputSchema>

export const SharedWithPrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)

export type SharedWithPrefixSchema = Schema.Schema.Type<typeof SharedWithPrefixSchema>

export const ListWorkloadSharesMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

export type ListWorkloadSharesMaxResultsSchema = Schema.Schema.Type<
  typeof ListWorkloadSharesMaxResultsSchema
>

export const ListLensSharesInputSchema = Schema.Struct({})

export type ListLensSharesInputSchema = Schema.Schema.Type<typeof ListLensSharesInputSchema>

export const ListLensesInputSchema = Schema.Struct({}).annotate({
  description: 'Input to list lenses.',
})

export type ListLensesInputSchema = Schema.Schema.Type<typeof ListLensesInputSchema>

export const ListMilestonesInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(MaxResultsSchema),
}).annotate({ description: 'Input to list all milestones for a workload.' })

export type ListMilestonesInputSchema = Schema.Schema.Type<typeof ListMilestonesInputSchema>

export const ListNotificationsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

export type ListNotificationsMaxResultsSchema = Schema.Schema.Type<
  typeof ListNotificationsMaxResultsSchema
>

export const ListNotificationsInputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(
    (() => {
      const M0 = ListNotificationsMaxResultsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return for this request.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ListNotificationsInputSchema = Schema.Schema.Type<typeof ListNotificationsInputSchema>

export const WorkloadNamePrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    'An optional string added to the beginning of each workload name returned in the results.',
})

export type WorkloadNamePrefixSchema = Schema.Schema.Type<typeof WorkloadNamePrefixSchema>

export const ListShareInvitationsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

export type ListShareInvitationsMaxResultsSchema = Schema.Schema.Type<
  typeof ListShareInvitationsMaxResultsSchema
>

export const ListShareInvitationsInputSchema = Schema.Struct({}).annotate({
  description: 'Input for List Share Invitations',
})

export type ListShareInvitationsInputSchema = Schema.Schema.Type<
  typeof ListShareInvitationsInputSchema
>

export const ListTagsForResourceInputSchema = Schema.Struct({})

export type ListTagsForResourceInputSchema = Schema.Schema.Type<
  typeof ListTagsForResourceInputSchema
>

export const ListWorkloadSharesInputSchema = Schema.Struct({}).annotate({
  description: 'Input for List Workload Share',
})

export type ListWorkloadSharesInputSchema = Schema.Schema.Type<typeof ListWorkloadSharesInputSchema>

export const ListWorkloadsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

export type ListWorkloadsMaxResultsSchema = Schema.Schema.Type<typeof ListWorkloadsMaxResultsSchema>

export const ListWorkloadsInputSchema = Schema.Struct({
  WorkloadNamePrefix: Schema.optionalKey(WorkloadNamePrefixSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(
    (() => {
      const M0 = ListWorkloadsMaxResultsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return for this request.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Input to list all workloads.' })

export type ListWorkloadsInputSchema = Schema.Schema.Type<typeof ListWorkloadsInputSchema>

export const OrganizationSharingStatusSchema = Schema.Literals(['ENABLED', 'DISABLED'])

export type OrganizationSharingStatusSchema = Schema.Schema.Type<
  typeof OrganizationSharingStatusSchema
>

export const PillarNotesSchema = Schema.Record(Schema.String, NotesSchema).annotate({
  description: 'List of pillar notes of a lens review in a workload.',
})

export type PillarNotesSchema = Schema.Schema.Type<typeof PillarNotesSchema>

export const ShareInvitationActionSchema = Schema.Literals(['ACCEPT', 'REJECT']).annotate({
  description: 'Share invitation action taken by contributor.',
})

export type ShareInvitationActionSchema = Schema.Schema.Type<typeof ShareInvitationActionSchema>

export const TagKeyListSchema = Schema.Array(TagKeySchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
)

export type TagKeyListSchema = Schema.Schema.Type<typeof TagKeyListSchema>

export const TagResourceInputSchema = Schema.Struct({
  Tags: (() => {
    const M0 = TagMapSchema
    const M1 = Schema.Unknown.annotate({ description: 'The tags for the resource.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type TagResourceInputSchema = Schema.Schema.Type<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = Schema.Struct({})

export type UntagResourceInputSchema = Schema.Schema.Type<typeof UntagResourceInputSchema>

export const UpdateAnswerInputSchema = Schema.Struct({
  SelectedChoices: Schema.optionalKey(SelectedChoicesSchema),
  ChoiceUpdates: Schema.optionalKey(
    (() => {
      const M0 = ChoiceUpdatesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Notes: Schema.optionalKey(NotesSchema),
  IsApplicable: Schema.optionalKey(IsApplicableSchema),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = AnswerReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a question is not applicable to your workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Input to update answer.' })

export type UpdateAnswerInputSchema = Schema.Schema.Type<typeof UpdateAnswerInputSchema>

export const UpdateGlobalSettingsInputSchema = Schema.Struct({
  OrganizationSharingStatus: Schema.optionalKey(
    (() => {
      const M0 = OrganizationSharingStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The status of organization sharing settings.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type UpdateGlobalSettingsInputSchema = Schema.Schema.Type<
  typeof UpdateGlobalSettingsInputSchema
>

export const UpdateLensReviewInputSchema = Schema.Struct({
  LensNotes: Schema.optionalKey(NotesSchema),
  PillarNotes: Schema.optionalKey(PillarNotesSchema),
}).annotate({ description: 'Input for update lens review.' })

export type UpdateLensReviewInputSchema = Schema.Schema.Type<typeof UpdateLensReviewInputSchema>

export const UpdateShareInvitationInputSchema = Schema.Struct({
  ShareInvitationAction: ShareInvitationActionSchema,
}).annotate({ description: 'Input for Update Share Invitation' })

export type UpdateShareInvitationInputSchema = Schema.Schema.Type<
  typeof UpdateShareInvitationInputSchema
>

export const UpdateWorkloadInputSchema = Schema.Struct({
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  Description: Schema.optionalKey(WorkloadDescriptionSchema),
  Environment: Schema.optionalKey(WorkloadEnvironmentSchema),
  AccountIds: Schema.optionalKey(WorkloadAccountIdsSchema),
  AwsRegions: Schema.optionalKey(WorkloadAwsRegionsSchema),
  NonAwsRegions: Schema.optionalKey(WorkloadNonAwsRegionsSchema),
  PillarPriorities: Schema.optionalKey(WorkloadPillarPrioritiesSchema),
  ArchitecturalDesign: Schema.optionalKey(WorkloadArchitecturalDesignSchema),
  ReviewOwner: Schema.optionalKey(WorkloadReviewOwnerSchema),
  IsReviewOwnerUpdateAcknowledged: Schema.optionalKey(
    (() => {
      const M0 = IsReviewOwnerUpdateAcknowledgedSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IndustryType: Schema.optionalKey(WorkloadIndustryTypeSchema),
  Industry: Schema.optionalKey(WorkloadIndustrySchema),
  Notes: Schema.optionalKey(NotesSchema),
  ImprovementStatus: Schema.optionalKey(WorkloadImprovementStatusSchema),
  DiscoveryConfig: Schema.optionalKey(
    (() => {
      const M0 = WorkloadDiscoveryConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Well-Architected discovery configuration settings to associate to the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Applications: Schema.optionalKey(
    (() => {
      const M0 = WorkloadApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of AppRegistry application ARNs to associate to the workload.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Input to update a workload.' })

export type UpdateWorkloadInputSchema = Schema.Schema.Type<typeof UpdateWorkloadInputSchema>

export const UpdateWorkloadShareInputSchema = Schema.Struct({
  PermissionType: PermissionTypeSchema,
}).annotate({ description: 'Input for Update Workload Share' })

export type UpdateWorkloadShareInputSchema = Schema.Schema.Type<
  typeof UpdateWorkloadShareInputSchema
>

export const UpgradeLensReviewInputSchema = Schema.Struct({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: Schema.optionalKey(ClientRequestTokenSchema),
})

export type UpgradeLensReviewInputSchema = Schema.Schema.Type<typeof UpgradeLensReviewInputSchema>
