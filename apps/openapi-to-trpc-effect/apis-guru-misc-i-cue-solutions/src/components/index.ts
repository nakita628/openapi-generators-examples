import { Schema } from 'effect'

export const PlanningLevelDataDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    historyValues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number))),
    timeSeriesId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['historyValues', 'timeSeriesId'].includes(key)),
  ),
)

export type PlanningLevelDataDtoSchema = Schema.Schema.Type<typeof PlanningLevelDataDtoSchema>

export const PlanningLevelInfoRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    discardData: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
    errorType: Schema.Literals([
      'MeanAbsolutePercentageError',
      'MeanSquaredError',
      'MeanAbsoluteError',
      'MedianAbsoluteDeviation',
      'None',
    ]).annotate({ jsonSchemaExamples: ['MeanAbsolutePercentageError'] }),
    holdOutPeriod: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [4] }),
    noFcst: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [18] }),
    outlierDetection: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
    periodicity: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [12] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'discardData',
        'errorType',
        'holdOutPeriod',
        'noFcst',
        'outlierDetection',
        'periodicity',
      ].includes(key),
    ),
  ),
)

export type PlanningLevelInfoRequestSchema = Schema.Schema.Type<
  typeof PlanningLevelInfoRequestSchema
>

export const AiPlanningLevelRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanningLevelDataDtoSchema))),
    method: Schema.Literals(['icueMLP', 'icueMLO', 'icueMLN']).annotate({
      jsonSchemaExamples: ['icueMLP | icueMLO'],
    }),
    params: Schema.optionalKey(PlanningLevelInfoRequestSchema),
    planningLevelId: Schema.String,
    startDate: Schema.String.annotate({ jsonSchemaExamples: ['1/16/2016'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['data', 'method', 'params', 'planningLevelId', 'startDate'].includes(key),
    ),
  ),
)

export type AiPlanningLevelRequestSchema = Schema.Schema.Type<typeof AiPlanningLevelRequestSchema>

export const EntityResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    dbConnection: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isActive: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['address', 'dbConnection', 'email', 'id', 'isActive', 'name', 'token'].includes(key),
    ),
  ),
)

export type EntityResponseSchema = Schema.Schema.Type<typeof EntityResponseSchema>

export const PlanningLevelForecastResultDataSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['date', 'value'].includes(key))),
)

export type PlanningLevelForecastResultDataSchema = Schema.Schema.Type<
  typeof PlanningLevelForecastResultDataSchema
>

export const ForecastHyperparameterResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    discardData: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
    ),
    errorType: Schema.optionalKey(
      Schema.Literals([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]).annotate({ jsonSchemaExamples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [4] }),
    ),
    noFcst: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [18] }),
    ),
    periodicity: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [12] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['discardData', 'errorType', 'holdOutPeriod', 'noFcst', 'periodicity'].includes(key),
    ),
  ),
)

export type ForecastHyperparameterResponseSchema = Schema.Schema.Type<
  typeof ForecastHyperparameterResponseSchema
>

export const ForecastBottomUpResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    forecastData: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PlanningLevelForecastResultDataSchema)),
    ),
    hyperparameters: Schema.optionalKey(ForecastHyperparameterResponseSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['forecastData', 'hyperparameters'].includes(key)),
  ),
)

export type ForecastBottomUpResponseSchema = Schema.Schema.Type<
  typeof ForecastBottomUpResponseSchema
>

export const ForecastOptimalParametersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    alpha: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    beta: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    gamma: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['alpha', 'beta', 'gamma'].includes(key)),
  ),
)

export type ForecastOptimalParametersResponseSchema = Schema.Schema.Type<
  typeof ForecastOptimalParametersResponseSchema
>

export const ForecastPerformanceDataRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    forecastValues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number))),
    historyValues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number))),
    timeSeriesId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['forecastValues', 'historyValues', 'timeSeriesId'].includes(key),
    ),
  ),
)

export type ForecastPerformanceDataRequestSchema = Schema.Schema.Type<
  typeof ForecastPerformanceDataRequestSchema
>

export const ForecastPerformanceRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    costOfError: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(ForecastPerformanceDataRequestSchema))),
    method: Schema.String.annotate({ jsonSchemaExamples: ['iCUE1'] }),
    params: Schema.optionalKey(PlanningLevelInfoRequestSchema),
    planningLevelId: Schema.String,
    rewindTimeFrame: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [12] }),
    startDate: Schema.String.annotate({ jsonSchemaExamples: ['1/16/2016'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'costOfError',
        'data',
        'method',
        'params',
        'planningLevelId',
        'rewindTimeFrame',
        'startDate',
      ].includes(key),
    ),
  ),
)

export type ForecastPerformanceRequestSchema = Schema.Schema.Type<
  typeof ForecastPerformanceRequestSchema
>

export const TimeSeriesForecastResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    forecastData: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PlanningLevelForecastResultDataSchema)),
    ),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeSeriesId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['error', 'forecastData', 'method', 'timeSeriesId'].includes(key),
    ),
  ),
)

export type TimeSeriesForecastResponseSchema = Schema.Schema.Type<
  typeof TimeSeriesForecastResponseSchema
>

export const ForecastResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hyperparameters: Schema.optionalKey(ForecastHyperparameterResponseSchema),
    timeSeries: Schema.optionalKey(Schema.NullOr(Schema.Array(TimeSeriesForecastResponseSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hyperparameters', 'timeSeries'].includes(key)),
  ),
)

export type ForecastResponseSchema = Schema.Schema.Type<typeof ForecastResponseSchema>

export const OutlierResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    index: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    type: Schema.optionalKey(
      Schema.Literals(['Additive', 'LevelShift', 'TemporaryChange', 'Seasonal']),
    ),
    value: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['index', 'type', 'value'].includes(key)),
  ),
)

export type OutlierResponseSchema = Schema.Schema.Type<typeof OutlierResponseSchema>

export const TimeSeriesFullDetailsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    forecastData: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PlanningLevelForecastResultDataSchema)),
    ),
    historyData: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PlanningLevelForecastResultDataSchema)),
    ),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    optimalParameters: Schema.optionalKey(ForecastOptimalParametersResponseSchema),
    outliers: Schema.optionalKey(Schema.NullOr(Schema.Array(OutlierResponseSchema))),
    timeSeriesId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'error',
        'forecastData',
        'historyData',
        'method',
        'optimalParameters',
        'outliers',
        'timeSeriesId',
      ].includes(key),
    ),
  ),
)

export type TimeSeriesFullDetailsResponseSchema = Schema.Schema.Type<
  typeof TimeSeriesFullDetailsResponseSchema
>

export const FullDetailsForecastResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hyperparameters: Schema.optionalKey(ForecastHyperparameterResponseSchema),
    timeSeries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TimeSeriesFullDetailsResponseSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hyperparameters', 'timeSeries'].includes(key)),
  ),
)

export type FullDetailsForecastResponseSchema = Schema.Schema.Type<
  typeof FullDetailsForecastResponseSchema
>

export const TimeSeriesHistoryAndForecastResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    forecastData: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PlanningLevelForecastResultDataSchema)),
    ),
    historyData: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PlanningLevelForecastResultDataSchema)),
    ),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeSeriesId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['error', 'forecastData', 'historyData', 'method', 'timeSeriesId'].includes(key),
    ),
  ),
)

export type TimeSeriesHistoryAndForecastResponseSchema = Schema.Schema.Type<
  typeof TimeSeriesHistoryAndForecastResponseSchema
>

export const HistoryAndForecastResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hyperparameters: Schema.optionalKey(ForecastHyperparameterResponseSchema),
    timeSeries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TimeSeriesHistoryAndForecastResponseSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hyperparameters', 'timeSeries'].includes(key)),
  ),
)

export type HistoryAndForecastResponseSchema = Schema.Schema.Type<
  typeof HistoryAndForecastResponseSchema
>

export const HyperparameterModelSchema = Schema.StructWithRest(
  Schema.Struct({
    abcClassificationThresholdA: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.8] }),
    ),
    abcClassificationThresholdB: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.95] }),
    ),
    abcClassificationThresholdC: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.95] }),
    ),
    discardData: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
    ),
    errorType: Schema.optionalKey(
      Schema.Literals([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]).annotate({ jsonSchemaExamples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [4] }),
    ),
    noFcst: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [18] }),
    ),
    outlierDetection: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    periodicity: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [12] }),
    ),
    xyzClassificationThresholdX: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.3] }),
    ),
    xyzClassificationThresholdY: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.6] }),
    ),
    xyzClassificationThresholdZ: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [0.6] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'abcClassificationThresholdA',
        'abcClassificationThresholdB',
        'abcClassificationThresholdC',
        'discardData',
        'errorType',
        'holdOutPeriod',
        'noFcst',
        'outlierDetection',
        'periodicity',
        'xyzClassificationThresholdX',
        'xyzClassificationThresholdY',
        'xyzClassificationThresholdZ',
      ].includes(key),
    ),
  ),
)

export type HyperparameterModelSchema = Schema.Schema.Type<typeof HyperparameterModelSchema>

export const JobResponseSchema = Schema.StructWithRest(
  Schema.Struct({ jobId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['jobId'].includes(key))))

export type JobResponseSchema = Schema.Schema.Type<typeof JobResponseSchema>

export const JsonForecastResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanningLevelDataDtoSchema))),
    planningLevelId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startDate: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1/16/2016'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'planningLevelId', 'startDate'].includes(key)),
  ),
)

export type JsonForecastResponseSchema = Schema.Schema.Type<typeof JsonForecastResponseSchema>

export const LifecycleManyToOneRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanningLevelDataDtoSchema))),
    planningLevelId: Schema.String,
    ratios: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'planningLevelId', 'ratios'].includes(key)),
  ),
)

export type LifecycleManyToOneRequestSchema = Schema.Schema.Type<
  typeof LifecycleManyToOneRequestSchema
>

export const LifecycleOneToOneRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(PlanningLevelDataDtoSchema),
    planningLevelId: Schema.String,
    ratio: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [15] })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'planningLevelId', 'ratio'].includes(key)),
  ),
)

export type LifecycleOneToOneRequestSchema = Schema.Schema.Type<
  typeof LifecycleOneToOneRequestSchema
>

export const MethodDtoSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    queue: Schema.optionalKey(Schema.NullOr(Schema.String)),
    replyQueue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['key', 'name', 'queue', 'replyQueue'].includes(key)),
  ),
)

export type MethodDtoSchema = Schema.Schema.Type<typeof MethodDtoSchema>

export const NewEntityRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['address', 'email', 'name'].includes(key)),
  ),
)

export type NewEntityRequestSchema = Schema.Schema.Type<typeof NewEntityRequestSchema>

export const NewModelRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'name'].includes(key))),
)

export type NewModelRequestSchema = Schema.Schema.Type<typeof NewModelRequestSchema>

export const NewTokenRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    entityToken: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    expirationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    userToken: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['entityToken', 'expirationDate', 'userToken'].includes(key)),
  ),
)

export type NewTokenRequestSchema = Schema.Schema.Type<typeof NewTokenRequestSchema>

export const NewUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    entityToken: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    firstname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isActive: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    lastname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['email', 'entityToken', 'firstname', 'isActive', 'lastname', 'phone'].includes(key),
    ),
  ),
)

export type NewUserRequestSchema = Schema.Schema.Type<typeof NewUserRequestSchema>

export const TimeSeriesOptimalParametersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
    optimalParameters: Schema.optionalKey(ForecastOptimalParametersResponseSchema),
    timeSeriesId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['method', 'optimalParameters', 'timeSeriesId'].includes(key),
    ),
  ),
)

export type TimeSeriesOptimalParametersResponseSchema = Schema.Schema.Type<
  typeof TimeSeriesOptimalParametersResponseSchema
>

export const OptimalParameterResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hyperparameters: Schema.optionalKey(ForecastHyperparameterResponseSchema),
    timeSeries: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TimeSeriesOptimalParametersResponseSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hyperparameters', 'timeSeries'].includes(key)),
  ),
)

export type OptimalParameterResponseSchema = Schema.Schema.Type<
  typeof OptimalParameterResponseSchema
>

export const OutliersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanningLevelDataDtoSchema))),
    planningLevelId: Schema.String,
    startDate: Schema.String.annotate({ jsonSchemaExamples: ['1/16/2016'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'planningLevelId', 'startDate'].includes(key)),
  ),
)

export type OutliersRequestSchema = Schema.Schema.Type<typeof OutliersRequestSchema>

export const PlanningLevelReRunRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    method: Schema.String.annotate({ jsonSchemaExamples: ['iCUE1'] }),
    params: Schema.optionalKey(PlanningLevelInfoRequestSchema),
    planningLevelId: Schema.Number.check(Schema.isInt32()),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['method', 'params', 'planningLevelId'].includes(key)),
  ),
)

export type PlanningLevelReRunRequestSchema = Schema.Schema.Type<
  typeof PlanningLevelReRunRequestSchema
>

export const PlanningLevelRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanningLevelDataDtoSchema))),
    method: Schema.String.annotate({ jsonSchemaExamples: ['iCUE1'] }),
    override: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    params: Schema.optionalKey(PlanningLevelInfoRequestSchema),
    planningLevelId: Schema.String,
    startDate: Schema.String.annotate({ jsonSchemaExamples: ['1/16/2016'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['data', 'method', 'override', 'params', 'planningLevelId', 'startDate'].includes(key),
    ),
  ),
)

export type PlanningLevelRequestSchema = Schema.Schema.Type<typeof PlanningLevelRequestSchema>

export const PortfolioAbcModelSchema = Schema.StructWithRest(
  Schema.Struct({
    abc12: Schema.optionalKey(Schema.String),
    abc12Value: Schema.optionalKey(Schema.Number),
    abc6: Schema.optionalKey(Schema.String),
    abc6Value: Schema.optionalKey(Schema.Number),
    abc9: Schema.optionalKey(Schema.String),
    abc9Value: Schema.optionalKey(Schema.Number),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thresholdA: Schema.optionalKey(Schema.Number),
    thresholdB: Schema.optionalKey(Schema.Number),
    thresholdC: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'abc12',
        'abc12Value',
        'abc6',
        'abc6Value',
        'abc9',
        'abc9Value',
        'id',
        'thresholdA',
        'thresholdB',
        'thresholdC',
      ].includes(key),
    ),
  ),
)

export type PortfolioAbcModelSchema = Schema.Schema.Type<typeof PortfolioAbcModelSchema>

export const PortfolioModelSchema = Schema.StructWithRest(
  Schema.Struct({
    abc12: Schema.optionalKey(Schema.String),
    abc12Value: Schema.optionalKey(Schema.Number),
    abc6: Schema.optionalKey(Schema.String),
    abc6Value: Schema.optionalKey(Schema.Number),
    abc9: Schema.optionalKey(Schema.String),
    abc9Value: Schema.optionalKey(Schema.Number),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thresholdA: Schema.optionalKey(Schema.Number),
    thresholdB: Schema.optionalKey(Schema.Number),
    thresholdC: Schema.optionalKey(Schema.Number),
    thresholdX: Schema.optionalKey(Schema.Number),
    thresholdY: Schema.optionalKey(Schema.Number),
    thresholdZ: Schema.optionalKey(Schema.Number),
    xyz12: Schema.optionalKey(Schema.String),
    xyz12Value: Schema.optionalKey(Schema.Number),
    xyz6: Schema.optionalKey(Schema.String),
    xyz6Value: Schema.optionalKey(Schema.Number),
    xyz9: Schema.optionalKey(Schema.String),
    xyz9Value: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'abc12',
        'abc12Value',
        'abc6',
        'abc6Value',
        'abc9',
        'abc9Value',
        'id',
        'thresholdA',
        'thresholdB',
        'thresholdC',
        'thresholdX',
        'thresholdY',
        'thresholdZ',
        'xyz12',
        'xyz12Value',
        'xyz6',
        'xyz6Value',
        'xyz9',
        'xyz9Value',
      ].includes(key),
    ),
  ),
)

export type PortfolioModelSchema = Schema.Schema.Type<typeof PortfolioModelSchema>

export const PortfolioRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanningLevelDataDtoSchema))),
    planningLevelId: Schema.String,
    startDate: Schema.String.annotate({ jsonSchemaExamples: ['1/16/2016'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'planningLevelId', 'startDate'].includes(key)),
  ),
)

export type PortfolioRequestSchema = Schema.Schema.Type<typeof PortfolioRequestSchema>

export const PortfolioXyzModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thresholdX: Schema.optionalKey(Schema.Number),
    thresholdY: Schema.optionalKey(Schema.Number),
    thresholdZ: Schema.optionalKey(Schema.Number),
    xyz12: Schema.optionalKey(Schema.String),
    xyz12Value: Schema.optionalKey(Schema.Number),
    xyz6: Schema.optionalKey(Schema.String),
    xyz6Value: Schema.optionalKey(Schema.Number),
    xyz9: Schema.optionalKey(Schema.String),
    xyz9Value: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'thresholdX',
        'thresholdY',
        'thresholdZ',
        'xyz12',
        'xyz12Value',
        'xyz6',
        'xyz6Value',
        'xyz9',
        'xyz9Value',
      ].includes(key),
    ),
  ),
)

export type PortfolioXyzModelSchema = Schema.Schema.Type<typeof PortfolioXyzModelSchema>

export const RewindHyperparameterResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    costOfError: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [200] }),
    ),
    discardData: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
    ),
    errorType: Schema.optionalKey(
      Schema.Literals([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]).annotate({ jsonSchemaExamples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [4] }),
    ),
    noFcst: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [18] }),
    ),
    periodicity: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({ jsonSchemaExamples: [12] }),
    ),
    rewindTimeFrame: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [12] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'costOfError',
        'discardData',
        'errorType',
        'holdOutPeriod',
        'noFcst',
        'periodicity',
        'rewindTimeFrame',
      ].includes(key),
    ),
  ),
)

export type RewindHyperparameterResponseSchema = Schema.Schema.Type<
  typeof RewindHyperparameterResponseSchema
>

export const RewindTimeSeriesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    customerError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    errorDiff: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    icueError: Schema.optionalKey(Schema.Number),
    timeSeries: Schema.optionalKey(Schema.NullOr(Schema.String)),
    totalCost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    useIcue: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['customerError', 'errorDiff', 'icueError', 'timeSeries', 'totalCost', 'useIcue'].includes(
        key,
      ),
    ),
  ),
)

export type RewindTimeSeriesResponseSchema = Schema.Schema.Type<
  typeof RewindTimeSeriesResponseSchema
>

export const RewindResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hyperparameters: Schema.optionalKey(RewindHyperparameterResponseSchema),
    timeSeries: Schema.optionalKey(Schema.NullOr(Schema.Array(RewindTimeSeriesResponseSchema))),
    totalCost: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hyperparameters', 'timeSeries', 'totalCost'].includes(key)),
  ),
)

export type RewindResponseSchema = Schema.Schema.Type<typeof RewindResponseSchema>

export const TimeSeriesOutliersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    outliers: Schema.optionalKey(Schema.NullOr(Schema.Array(OutlierResponseSchema))),
    timeSeriesId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['outliers', 'timeSeriesId'].includes(key)),
  ),
)

export type TimeSeriesOutliersResponseSchema = Schema.Schema.Type<
  typeof TimeSeriesOutliersResponseSchema
>

export const ToggleRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isActive: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'isActive'].includes(key))),
)

export type ToggleRequestSchema = Schema.Schema.Type<typeof ToggleRequestSchema>

export const ToggleUserRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    entityId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isActive: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['entityId', 'id', 'isActive'].includes(key)),
  ),
)

export type ToggleUserRequestSchema = Schema.Schema.Type<typeof ToggleUserRequestSchema>
