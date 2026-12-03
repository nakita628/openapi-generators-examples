import * as v from 'valibot'

export const PlanningLevelDataDtoSchema = v.partial(
  v.strictObject({
    historyValues: v.nullable(v.array(v.number())),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type PlanningLevelDataDtoSchema = v.InferOutput<typeof PlanningLevelDataDtoSchema>

export const PlanningLevelInfoRequestSchema = v.strictObject({
  discardData: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  errorType: v.pipe(
    v.picklist([
      'MeanAbsolutePercentageError',
      'MeanSquaredError',
      'MeanAbsoluteError',
      'MedianAbsoluteDeviation',
      'None',
    ]),
    v.metadata({ examples: ['MeanAbsolutePercentageError'] }),
  ),
  holdOutPeriod: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [4] }),
  ),
  noFcst: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [18] }),
  ),
  outlierDetection: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  periodicity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [12] }),
  ),
})

export type PlanningLevelInfoRequestSchema = v.InferOutput<typeof PlanningLevelInfoRequestSchema>

export const AiPlanningLevelRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  method: v.pipe(
    v.picklist(['icueMLP', 'icueMLO', 'icueMLN']),
    v.metadata({ examples: ['icueMLP | icueMLO'] }),
  ),
  params: v.optional(PlanningLevelInfoRequestSchema),
  planningLevelId: v.string(),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type AiPlanningLevelRequestSchema = v.InferOutput<typeof AiPlanningLevelRequestSchema>

export const EntityResponseSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    dbConnection: v.nullable(v.string()),
    email: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isActive: v.boolean(),
    name: v.nullable(v.string()),
    token: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type EntityResponseSchema = v.InferOutput<typeof EntityResponseSchema>

export const PlanningLevelForecastResultDataSchema = v.partial(
  v.strictObject({ date: v.nullable(v.string()), value: v.number() }),
)

export type PlanningLevelForecastResultDataSchema = v.InferOutput<
  typeof PlanningLevelForecastResultDataSchema
>

export const ForecastHyperparameterResponseSchema = v.partial(
  v.strictObject({
    discardData: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
    errorType: v.pipe(
      v.picklist([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]),
      v.metadata({ examples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [4] }),
    ),
    noFcst: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [18] }),
    ),
    periodicity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [12] }),
    ),
  }),
)

export type ForecastHyperparameterResponseSchema = v.InferOutput<
  typeof ForecastHyperparameterResponseSchema
>

export const ForecastBottomUpResponseSchema = v.partial(
  v.strictObject({
    forecastData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    hyperparameters: ForecastHyperparameterResponseSchema,
  }),
)

export type ForecastBottomUpResponseSchema = v.InferOutput<typeof ForecastBottomUpResponseSchema>

export const ForecastOptimalParametersResponseSchema = v.partial(
  v.strictObject({
    alpha: v.nullable(v.number()),
    beta: v.nullable(v.number()),
    gamma: v.nullable(v.number()),
  }),
)

export type ForecastOptimalParametersResponseSchema = v.InferOutput<
  typeof ForecastOptimalParametersResponseSchema
>

export const ForecastPerformanceDataRequestSchema = v.partial(
  v.strictObject({
    forecastValues: v.nullable(v.array(v.number())),
    historyValues: v.nullable(v.array(v.number())),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type ForecastPerformanceDataRequestSchema = v.InferOutput<
  typeof ForecastPerformanceDataRequestSchema
>

export const ForecastPerformanceRequestSchema = v.strictObject({
  costOfError: v.optional(v.pipe(v.number(), v.metadata({ examples: [200] }))),
  data: v.optional(v.nullable(v.array(ForecastPerformanceDataRequestSchema))),
  method: v.pipe(v.string(), v.metadata({ examples: ['iCUE1'] })),
  params: v.optional(PlanningLevelInfoRequestSchema),
  planningLevelId: v.string(),
  rewindTimeFrame: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [12] }),
  ),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type ForecastPerformanceRequestSchema = v.InferOutput<
  typeof ForecastPerformanceRequestSchema
>

export const TimeSeriesForecastResponseSchema = v.partial(
  v.strictObject({
    error: v.nullable(v.number()),
    forecastData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    method: v.nullable(v.string()),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesForecastResponseSchema = v.InferOutput<
  typeof TimeSeriesForecastResponseSchema
>

export const ForecastResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(TimeSeriesForecastResponseSchema)),
  }),
)

export type ForecastResponseSchema = v.InferOutput<typeof ForecastResponseSchema>

export const OutlierResponseSchema = v.partial(
  v.strictObject({
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.picklist(['Additive', 'LevelShift', 'TemporaryChange', 'Seasonal']),
    value: v.number(),
  }),
)

export type OutlierResponseSchema = v.InferOutput<typeof OutlierResponseSchema>

export const TimeSeriesFullDetailsResponseSchema = v.partial(
  v.strictObject({
    error: v.nullable(v.number()),
    forecastData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    historyData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    method: v.nullable(v.string()),
    optimalParameters: ForecastOptimalParametersResponseSchema,
    outliers: v.nullable(v.array(OutlierResponseSchema)),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesFullDetailsResponseSchema = v.InferOutput<
  typeof TimeSeriesFullDetailsResponseSchema
>

export const FullDetailsForecastResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(TimeSeriesFullDetailsResponseSchema)),
  }),
)

export type FullDetailsForecastResponseSchema = v.InferOutput<
  typeof FullDetailsForecastResponseSchema
>

export const TimeSeriesHistoryAndForecastResponseSchema = v.partial(
  v.strictObject({
    error: v.nullable(v.number()),
    forecastData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    historyData: v.nullable(v.array(PlanningLevelForecastResultDataSchema)),
    method: v.nullable(v.string()),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesHistoryAndForecastResponseSchema = v.InferOutput<
  typeof TimeSeriesHistoryAndForecastResponseSchema
>

export const HistoryAndForecastResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(TimeSeriesHistoryAndForecastResponseSchema)),
  }),
)

export type HistoryAndForecastResponseSchema = v.InferOutput<
  typeof HistoryAndForecastResponseSchema
>

export const HyperparameterModelSchema = v.partial(
  v.strictObject({
    abcClassificationThresholdA: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.8] })),
    abcClassificationThresholdB: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.95] })),
    abcClassificationThresholdC: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.95] })),
    discardData: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
    errorType: v.pipe(
      v.picklist([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]),
      v.metadata({ examples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [4] }),
    ),
    noFcst: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [18] }),
    ),
    outlierDetection: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
    periodicity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [12] }),
    ),
    xyzClassificationThresholdX: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.3] })),
    xyzClassificationThresholdY: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.6] })),
    xyzClassificationThresholdZ: v.pipe(v.nullable(v.number()), v.metadata({ examples: [0.6] })),
  }),
)

export type HyperparameterModelSchema = v.InferOutput<typeof HyperparameterModelSchema>

export const JobResponseSchema = v.partial(
  v.strictObject({
    jobId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type JobResponseSchema = v.InferOutput<typeof JobResponseSchema>

export const JsonForecastResponseSchema = v.partial(
  v.strictObject({
    data: v.nullable(v.array(PlanningLevelDataDtoSchema)),
    planningLevelId: v.nullable(v.string()),
    startDate: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1/16/2016'] })),
  }),
)

export type JsonForecastResponseSchema = v.InferOutput<typeof JsonForecastResponseSchema>

export const LifecycleManyToOneRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  planningLevelId: v.string(),
  ratios: v.optional(v.nullable(v.array(v.number()))),
})

export type LifecycleManyToOneRequestSchema = v.InferOutput<typeof LifecycleManyToOneRequestSchema>

export const LifecycleOneToOneRequestSchema = v.strictObject({
  data: v.optional(PlanningLevelDataDtoSchema),
  planningLevelId: v.string(),
  ratio: v.optional(v.pipe(v.number(), v.metadata({ examples: [15] }))),
})

export type LifecycleOneToOneRequestSchema = v.InferOutput<typeof LifecycleOneToOneRequestSchema>

export const MethodDtoSchema = v.partial(
  v.strictObject({
    key: v.nullable(v.string()),
    name: v.nullable(v.string()),
    queue: v.nullable(v.string()),
    replyQueue: v.nullable(v.string()),
  }),
)

export type MethodDtoSchema = v.InferOutput<typeof MethodDtoSchema>

export const NewEntityRequestSchema = v.partial(
  v.strictObject({
    address: v.nullable(v.string()),
    email: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type NewEntityRequestSchema = v.InferOutput<typeof NewEntityRequestSchema>

export const NewModelRequestSchema = v.partial(
  v.strictObject({ key: v.nullable(v.string()), name: v.nullable(v.string()) }),
)

export type NewModelRequestSchema = v.InferOutput<typeof NewModelRequestSchema>

export const NewTokenRequestSchema = v.partial(
  v.strictObject({
    entityToken: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    expirationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userToken: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type NewTokenRequestSchema = v.InferOutput<typeof NewTokenRequestSchema>

export const NewUserRequestSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    entityToken: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    firstname: v.nullable(v.string()),
    isActive: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    lastname: v.nullable(v.string()),
    phone: v.nullable(v.string()),
  }),
)

export type NewUserRequestSchema = v.InferOutput<typeof NewUserRequestSchema>

export const TimeSeriesOptimalParametersResponseSchema = v.partial(
  v.strictObject({
    method: v.nullable(v.string()),
    optimalParameters: ForecastOptimalParametersResponseSchema,
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesOptimalParametersResponseSchema = v.InferOutput<
  typeof TimeSeriesOptimalParametersResponseSchema
>

export const OptimalParameterResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: ForecastHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(TimeSeriesOptimalParametersResponseSchema)),
  }),
)

export type OptimalParameterResponseSchema = v.InferOutput<typeof OptimalParameterResponseSchema>

export const OutliersRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  planningLevelId: v.string(),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type OutliersRequestSchema = v.InferOutput<typeof OutliersRequestSchema>

export const PlanningLevelReRunRequestSchema = v.strictObject({
  method: v.pipe(v.string(), v.metadata({ examples: ['iCUE1'] })),
  params: v.optional(PlanningLevelInfoRequestSchema),
  planningLevelId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type PlanningLevelReRunRequestSchema = v.InferOutput<typeof PlanningLevelReRunRequestSchema>

export const PlanningLevelRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  method: v.pipe(v.string(), v.metadata({ examples: ['iCUE1'] })),
  override: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  params: v.optional(PlanningLevelInfoRequestSchema),
  planningLevelId: v.string(),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type PlanningLevelRequestSchema = v.InferOutput<typeof PlanningLevelRequestSchema>

export const PortfolioAbcModelSchema = v.partial(
  v.strictObject({
    abc12: v.string(),
    abc12Value: v.number(),
    abc6: v.string(),
    abc6Value: v.number(),
    abc9: v.string(),
    abc9Value: v.number(),
    id: v.nullable(v.string()),
    thresholdA: v.number(),
    thresholdB: v.number(),
    thresholdC: v.number(),
  }),
)

export type PortfolioAbcModelSchema = v.InferOutput<typeof PortfolioAbcModelSchema>

export const PortfolioModelSchema = v.partial(
  v.strictObject({
    abc12: v.string(),
    abc12Value: v.number(),
    abc6: v.string(),
    abc6Value: v.number(),
    abc9: v.string(),
    abc9Value: v.number(),
    id: v.nullable(v.string()),
    thresholdA: v.number(),
    thresholdB: v.number(),
    thresholdC: v.number(),
    thresholdX: v.number(),
    thresholdY: v.number(),
    thresholdZ: v.number(),
    xyz12: v.string(),
    xyz12Value: v.number(),
    xyz6: v.string(),
    xyz6Value: v.number(),
    xyz9: v.string(),
    xyz9Value: v.number(),
  }),
)

export type PortfolioModelSchema = v.InferOutput<typeof PortfolioModelSchema>

export const PortfolioRequestSchema = v.strictObject({
  data: v.optional(v.nullable(v.array(PlanningLevelDataDtoSchema))),
  planningLevelId: v.string(),
  startDate: v.pipe(v.string(), v.metadata({ examples: ['1/16/2016'] })),
})

export type PortfolioRequestSchema = v.InferOutput<typeof PortfolioRequestSchema>

export const PortfolioXyzModelSchema = v.partial(
  v.strictObject({
    id: v.nullable(v.string()),
    thresholdX: v.number(),
    thresholdY: v.number(),
    thresholdZ: v.number(),
    xyz12: v.string(),
    xyz12Value: v.number(),
    xyz6: v.string(),
    xyz6Value: v.number(),
    xyz9: v.string(),
    xyz9Value: v.number(),
  }),
)

export type PortfolioXyzModelSchema = v.InferOutput<typeof PortfolioXyzModelSchema>

export const RewindHyperparameterResponseSchema = v.partial(
  v.strictObject({
    costOfError: v.pipe(v.nullable(v.number()), v.metadata({ examples: [200] })),
    discardData: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
    errorType: v.pipe(
      v.picklist([
        'MeanAbsolutePercentageError',
        'MeanSquaredError',
        'MeanAbsoluteError',
        'MedianAbsoluteDeviation',
        'None',
      ]),
      v.metadata({ examples: ['MeanAbsolutePercentageError'] }),
    ),
    holdOutPeriod: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [4] }),
    ),
    noFcst: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [18] }),
    ),
    periodicity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [12] }),
    ),
    rewindTimeFrame: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [12] }),
    ),
  }),
)

export type RewindHyperparameterResponseSchema = v.InferOutput<
  typeof RewindHyperparameterResponseSchema
>

export const RewindTimeSeriesResponseSchema = v.partial(
  v.strictObject({
    customerError: v.nullable(v.number()),
    errorDiff: v.nullable(v.number()),
    icueError: v.number(),
    timeSeries: v.nullable(v.string()),
    totalCost: v.nullable(v.number()),
    useIcue: v.nullable(v.boolean()),
  }),
)

export type RewindTimeSeriesResponseSchema = v.InferOutput<typeof RewindTimeSeriesResponseSchema>

export const RewindResponseSchema = v.partial(
  v.strictObject({
    hyperparameters: RewindHyperparameterResponseSchema,
    timeSeries: v.nullable(v.array(RewindTimeSeriesResponseSchema)),
    totalCost: v.number(),
  }),
)

export type RewindResponseSchema = v.InferOutput<typeof RewindResponseSchema>

export const TimeSeriesOutliersResponseSchema = v.partial(
  v.strictObject({
    outliers: v.nullable(v.array(OutlierResponseSchema)),
    timeSeriesId: v.nullable(v.string()),
  }),
)

export type TimeSeriesOutliersResponseSchema = v.InferOutput<
  typeof TimeSeriesOutliersResponseSchema
>

export const ToggleRequestSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isActive: v.boolean(),
  }),
)

export type ToggleRequestSchema = v.InferOutput<typeof ToggleRequestSchema>

export const ToggleUserRequestSchema = v.partial(
  v.strictObject({
    entityId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isActive: v.boolean(),
  }),
)

export type ToggleUserRequestSchema = v.InferOutput<typeof ToggleUserRequestSchema>
