import * as v from 'valibot'

export const AltLabelModeSchema = v.union([v.literal(1), v.literal(2)])

export type AltLabelModeSchema = v.InferOutput<typeof AltLabelModeSchema>

export const AltLabelSchema = v.partial(
  v.strictObject({
    langIdent: v.nullable(v.string()),
    mode: AltLabelModeSchema,
    text: v.nullable(v.string()),
  }),
)

export type AltLabelSchema = v.InferOutput<typeof AltLabelSchema>

export const ParentRefSchema = v.partial(
  v.strictObject({
    parentValueIdent: v.nullable(v.string()),
    parentVariableIdent: v.nullable(v.string()),
  }),
)

export type ParentRefSchema = v.InferOutput<typeof ParentRefSchema>

export const DataItemSchema = v.partial(
  v.strictObject({
    ident: v.nullable(v.string()),
    parentIdent: v.nullable(ParentRefSchema),
    values: v.nullable(v.array(v.string())),
  }),
)

export type DataItemSchema = v.InferOutput<typeof DataItemSchema>

export const LevelSchema = v.partial(v.strictObject({ ident: v.nullable(v.string()) }))

export type LevelSchema = v.InferOutput<typeof LevelSchema>

type HierarchicalInterviewType = {
  dataItems?: (v.InferOutput<typeof DataItemSchema>[] | null) | undefined
  hierarchicalInterviews?: (HierarchicalInterviewType[] | null) | undefined
  ident?: (string | null) | undefined
  level?: v.InferOutput<typeof LevelSchema> | undefined
}

export const HierarchicalInterviewSchema: v.GenericSchema<HierarchicalInterviewType> = v.partial(
  v.strictObject({
    dataItems: v.nullable(v.array(DataItemSchema)),
    hierarchicalInterviews: v.nullable(v.array(v.lazy(() => HierarchicalInterviewSchema))),
    ident: v.nullable(v.string()),
    level: v.nullable(LevelSchema),
  }),
)

export type HierarchicalInterviewSchema = v.InferOutput<typeof HierarchicalInterviewSchema>

type LanguageType = {
  ident?: (string | null) | undefined
  name?: (string | null) | undefined
  subLanguages?: (LanguageType[] | null) | undefined
}

export const LanguageSchema: v.GenericSchema<LanguageType> = v.partial(
  v.strictObject({
    ident: v.nullable(v.string()),
    name: v.nullable(v.string()),
    subLanguages: v.nullable(v.array(v.lazy(() => LanguageSchema))),
  }),
)

export type LanguageSchema = v.InferOutput<typeof LanguageSchema>

export const LabelSchema = v.partial(
  v.strictObject({ altLabels: v.nullable(v.array(AltLabelSchema)), text: v.nullable(v.string()) }),
)

export type LabelSchema = v.InferOutput<typeof LabelSchema>

export const ParentTypeSchema = v.union([v.literal(1), v.literal(2), v.literal(3)])

export type ParentTypeSchema = v.InferOutput<typeof ParentTypeSchema>

export const VariableTypeSchema = v.union([
  v.literal(1),
  v.literal(2),
  v.literal(3),
  v.literal(4),
  v.literal(5),
  v.literal(6),
  v.literal(7),
  v.literal(8),
])

export type VariableTypeSchema = v.InferOutput<typeof VariableTypeSchema>

export const UseTypeSchema = v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)])

export type UseTypeSchema = v.InferOutput<typeof UseTypeSchema>

export const ValueRangeSchema = v.partial(
  v.strictObject({ from: v.nullable(v.string()), to: v.nullable(v.string()) }),
)

export type ValueRangeSchema = v.InferOutput<typeof ValueRangeSchema>

export const ValueSchema = v.partial(
  v.strictObject({
    code: v.nullable(v.string()),
    ident: v.nullable(v.string()),
    label: v.nullable(LabelSchema),
    score: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type ValueSchema = v.InferOutput<typeof ValueSchema>

export const VariableValuesSchema = v.partial(
  v.strictObject({ range: v.nullable(ValueRangeSchema), values: v.nullable(v.array(ValueSchema)) }),
)

export type VariableValuesSchema = v.InferOutput<typeof VariableValuesSchema>

type VariableType2 = {
  ident?: (string | null) | undefined
  label?: v.InferOutput<typeof LabelSchema> | undefined
  maxResponses?: number | undefined
  name?: (string | null) | undefined
  parentType?: v.InferOutput<typeof ParentTypeSchema> | undefined
  questions?: (VariableType2[] | null) | undefined
  type?: v.InferOutput<typeof VariableTypeSchema> | undefined
  use?: v.InferOutput<typeof UseTypeSchema> | undefined
  variableValues?: v.InferOutput<typeof VariableValuesSchema> | undefined
}

export const VariableSchema: v.GenericSchema<VariableType2> = v.partial(
  v.strictObject({
    ident: v.nullable(v.string()),
    label: v.nullable(LabelSchema),
    maxResponses: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    parentType: ParentTypeSchema,
    questions: v.nullable(v.array(v.lazy(() => VariableSchema))),
    type: VariableTypeSchema,
    use: UseTypeSchema,
    variableValues: v.nullable(VariableValuesSchema),
  }),
)

export type VariableSchema = v.InferOutput<typeof VariableSchema>

export const SurveyMetadataBaseSchema = v.partial(
  v.strictObject({
    interviewCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    languages: v.nullable(v.array(LanguageSchema)),
    name: v.nullable(v.string()),
    title: v.nullable(v.string()),
    variables: v.nullable(v.array(VariableSchema)),
  }),
)

export type SurveyMetadataBaseSchema = v.InferOutput<typeof SurveyMetadataBaseSchema>

export const ParentDetailsSchema = v.partial(
  v.strictObject({
    level: v.nullable(v.string()),
    linkVar: v.nullable(v.string()),
    ordered: v.boolean(),
  }),
)

export type ParentDetailsSchema = v.InferOutput<typeof ParentDetailsSchema>

export const HierarchySchema = v.partial(
  v.strictObject({
    ident: v.nullable(v.string()),
    metadata: v.nullable(SurveyMetadataBaseSchema),
    parent: v.nullable(ParentDetailsSchema),
  }),
)

export type HierarchySchema = v.InferOutput<typeof HierarchySchema>

export const InterviewSchema = v.partial(
  v.strictObject({
    dataItems: v.nullable(v.array(DataItemSchema)),
    hierarchicalInterviews: v.nullable(v.array(HierarchicalInterviewSchema)),
    ident: v.nullable(v.string()),
  }),
)

export type InterviewSchema = v.InferOutput<typeof InterviewSchema>

export const SurveyDetailSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.nullable(v.string()),
    title: v.nullable(v.string()),
  }),
)

export type SurveyDetailSchema = v.InferOutput<typeof SurveyDetailSchema>

export const SurveyMetadataSchema = v.partial(
  v.strictObject({
    hierarchies: v.nullable(v.array(HierarchySchema)),
    interviewCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    languages: v.nullable(v.array(LanguageSchema)),
    name: v.nullable(v.string()),
    title: v.nullable(v.string()),
    variables: v.nullable(v.array(VariableSchema)),
  }),
)

export type SurveyMetadataSchema = v.InferOutput<typeof SurveyMetadataSchema>
