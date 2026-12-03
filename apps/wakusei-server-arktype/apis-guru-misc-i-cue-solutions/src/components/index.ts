import { type } from 'arktype'

export const PlanningLevelDataDtoSchema = type({
  'historyValues?': 'number[] | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type PlanningLevelDataDtoSchema = typeof PlanningLevelDataDtoSchema.infer

export const PlanningLevelInfoRequestSchema = type({
  discardData: 'boolean',
  errorType:
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  holdOutPeriod: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  noFcst: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  outlierDetection: 'boolean',
  periodicity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PlanningLevelInfoRequestSchema = typeof PlanningLevelInfoRequestSchema.infer

export const AiPlanningLevelRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  method: "'icueMLP' | 'icueMLO' | 'icueMLN'",
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
})

export type AiPlanningLevelRequestSchema = typeof AiPlanningLevelRequestSchema.infer

export const EntityResponseSchema = type({
  'address?': 'string | null',
  'dbConnection?': 'string | null',
  'email?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isActive?': 'boolean',
  'name?': 'string | null',
  'token?': 'string.uuid',
  '+': 'reject',
})

export type EntityResponseSchema = typeof EntityResponseSchema.infer

export const PlanningLevelForecastResultDataSchema = type({
  'date?': 'string | null',
  'value?': 'number',
  '+': 'reject',
})

export type PlanningLevelForecastResultDataSchema =
  typeof PlanningLevelForecastResultDataSchema.infer

export const ForecastHyperparameterResponseSchema = type({
  'discardData?': 'boolean | null',
  'errorType?':
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  'holdOutPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'noFcst?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'periodicity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ForecastHyperparameterResponseSchema = typeof ForecastHyperparameterResponseSchema.infer

export const ForecastBottomUpResponseSchema = type({
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  '+': 'reject',
})

export type ForecastBottomUpResponseSchema = typeof ForecastBottomUpResponseSchema.infer

export const ForecastOptimalParametersResponseSchema = type({
  'alpha?': 'number | null',
  'beta?': 'number | null',
  'gamma?': 'number | null',
  '+': 'reject',
})

export type ForecastOptimalParametersResponseSchema =
  typeof ForecastOptimalParametersResponseSchema.infer

export const ForecastPerformanceDataRequestSchema = type({
  'forecastValues?': 'number[] | null',
  'historyValues?': 'number[] | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type ForecastPerformanceDataRequestSchema = typeof ForecastPerformanceDataRequestSchema.infer

export const ForecastPerformanceRequestSchema = type({
  'costOfError?': 'number',
  'data?': type(type(ForecastPerformanceDataRequestSchema).array()).or('null'),
  method: 'string',
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'string',
  rewindTimeFrame: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  startDate: 'string',
  '+': 'reject',
})

export type ForecastPerformanceRequestSchema = typeof ForecastPerformanceRequestSchema.infer

export const TimeSeriesForecastResponseSchema = type({
  'error?': 'number | null',
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'method?': 'string | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesForecastResponseSchema = typeof TimeSeriesForecastResponseSchema.infer

export const ForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesForecastResponseSchema).array()).or('null'),
  '+': 'reject',
})

export type ForecastResponseSchema = typeof ForecastResponseSchema.infer

export const OutlierResponseSchema = type({
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': "'Additive' | 'LevelShift' | 'TemporaryChange' | 'Seasonal'",
  'value?': 'number',
  '+': 'reject',
})

export type OutlierResponseSchema = typeof OutlierResponseSchema.infer

export const TimeSeriesFullDetailsResponseSchema = type({
  'error?': 'number | null',
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'historyData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'method?': 'string | null',
  'optimalParameters?': ForecastOptimalParametersResponseSchema,
  'outliers?': type(type(OutlierResponseSchema).array()).or('null'),
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesFullDetailsResponseSchema = typeof TimeSeriesFullDetailsResponseSchema.infer

export const FullDetailsForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesFullDetailsResponseSchema).array()).or('null'),
  '+': 'reject',
})

export type FullDetailsForecastResponseSchema = typeof FullDetailsForecastResponseSchema.infer

export const TimeSeriesHistoryAndForecastResponseSchema = type({
  'error?': 'number | null',
  'forecastData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'historyData?': type(type(PlanningLevelForecastResultDataSchema).array()).or('null'),
  'method?': 'string | null',
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesHistoryAndForecastResponseSchema =
  typeof TimeSeriesHistoryAndForecastResponseSchema.infer

export const HistoryAndForecastResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesHistoryAndForecastResponseSchema).array()).or('null'),
  '+': 'reject',
})

export type HistoryAndForecastResponseSchema = typeof HistoryAndForecastResponseSchema.infer

export const HyperparameterModelSchema = type({
  'abcClassificationThresholdA?': 'number | null',
  'abcClassificationThresholdB?': 'number | null',
  'abcClassificationThresholdC?': 'number | null',
  'discardData?': 'boolean | null',
  'errorType?':
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  'holdOutPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'noFcst?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'outlierDetection?': 'boolean | null',
  'periodicity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'xyzClassificationThresholdX?': 'number | null',
  'xyzClassificationThresholdY?': 'number | null',
  'xyzClassificationThresholdZ?': 'number | null',
  '+': 'reject',
})

export type HyperparameterModelSchema = typeof HyperparameterModelSchema.infer

export const JobResponseSchema = type({
  'jobId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type JobResponseSchema = typeof JobResponseSchema.infer

export const JsonForecastResponseSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  'planningLevelId?': 'string | null',
  'startDate?': 'string | null',
  '+': 'reject',
})

export type JsonForecastResponseSchema = typeof JsonForecastResponseSchema.infer

export const LifecycleManyToOneRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  'ratios?': 'number[] | null',
  '+': 'reject',
})

export type LifecycleManyToOneRequestSchema = typeof LifecycleManyToOneRequestSchema.infer

export const LifecycleOneToOneRequestSchema = type({
  'data?': PlanningLevelDataDtoSchema,
  planningLevelId: 'string',
  'ratio?': 'number',
  '+': 'reject',
})

export type LifecycleOneToOneRequestSchema = typeof LifecycleOneToOneRequestSchema.infer

export const MethodDtoSchema = type({
  'key?': 'string | null',
  'name?': 'string | null',
  'queue?': 'string | null',
  'replyQueue?': 'string | null',
  '+': 'reject',
})

export type MethodDtoSchema = typeof MethodDtoSchema.infer

export const NewEntityRequestSchema = type({
  'address?': 'string | null',
  'email?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type NewEntityRequestSchema = typeof NewEntityRequestSchema.infer

export const NewModelRequestSchema = type({
  'key?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type NewModelRequestSchema = typeof NewModelRequestSchema.infer

export const NewTokenRequestSchema = type({
  'entityToken?': 'string.uuid',
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userToken?': 'string.uuid',
  '+': 'reject',
})

export type NewTokenRequestSchema = typeof NewTokenRequestSchema.infer

export const NewUserRequestSchema = type({
  'email?': 'string | null',
  'entityToken?': 'string.uuid',
  'firstname?': 'string | null',
  'isActive?': 'boolean',
  'lastname?': 'string | null',
  'phone?': 'string | null',
  '+': 'reject',
})

export type NewUserRequestSchema = typeof NewUserRequestSchema.infer

export const TimeSeriesOptimalParametersResponseSchema = type({
  'method?': 'string | null',
  'optimalParameters?': ForecastOptimalParametersResponseSchema,
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesOptimalParametersResponseSchema =
  typeof TimeSeriesOptimalParametersResponseSchema.infer

export const OptimalParameterResponseSchema = type({
  'hyperparameters?': ForecastHyperparameterResponseSchema,
  'timeSeries?': type(type(TimeSeriesOptimalParametersResponseSchema).array()).or('null'),
  '+': 'reject',
})

export type OptimalParameterResponseSchema = typeof OptimalParameterResponseSchema.infer

export const OutliersRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
})

export type OutliersRequestSchema = typeof OutliersRequestSchema.infer

export const PlanningLevelReRunRequestSchema = type({
  method: 'string',
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PlanningLevelReRunRequestSchema = typeof PlanningLevelReRunRequestSchema.infer

export const PlanningLevelRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  method: 'string',
  'override?': 'boolean',
  'params?': PlanningLevelInfoRequestSchema,
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
})

export type PlanningLevelRequestSchema = typeof PlanningLevelRequestSchema.infer

export const PortfolioAbcModelSchema = type({
  'abc12?': 'string',
  'abc12Value?': 'number',
  'abc6?': 'string',
  'abc6Value?': 'number',
  'abc9?': 'string',
  'abc9Value?': 'number',
  'id?': 'string | null',
  'thresholdA?': 'number',
  'thresholdB?': 'number',
  'thresholdC?': 'number',
  '+': 'reject',
})

export type PortfolioAbcModelSchema = typeof PortfolioAbcModelSchema.infer

export const PortfolioModelSchema = type({
  'abc12?': 'string',
  'abc12Value?': 'number',
  'abc6?': 'string',
  'abc6Value?': 'number',
  'abc9?': 'string',
  'abc9Value?': 'number',
  'id?': 'string | null',
  'thresholdA?': 'number',
  'thresholdB?': 'number',
  'thresholdC?': 'number',
  'thresholdX?': 'number',
  'thresholdY?': 'number',
  'thresholdZ?': 'number',
  'xyz12?': 'string',
  'xyz12Value?': 'number',
  'xyz6?': 'string',
  'xyz6Value?': 'number',
  'xyz9?': 'string',
  'xyz9Value?': 'number',
  '+': 'reject',
})

export type PortfolioModelSchema = typeof PortfolioModelSchema.infer

export const PortfolioRequestSchema = type({
  'data?': type(type(PlanningLevelDataDtoSchema).array()).or('null'),
  planningLevelId: 'string',
  startDate: 'string',
  '+': 'reject',
})

export type PortfolioRequestSchema = typeof PortfolioRequestSchema.infer

export const PortfolioXyzModelSchema = type({
  'id?': 'string | null',
  'thresholdX?': 'number',
  'thresholdY?': 'number',
  'thresholdZ?': 'number',
  'xyz12?': 'string',
  'xyz12Value?': 'number',
  'xyz6?': 'string',
  'xyz6Value?': 'number',
  'xyz9?': 'string',
  'xyz9Value?': 'number',
  '+': 'reject',
})

export type PortfolioXyzModelSchema = typeof PortfolioXyzModelSchema.infer

export const RewindHyperparameterResponseSchema = type({
  'costOfError?': 'number | null',
  'discardData?': 'boolean | null',
  'errorType?':
    "'MeanAbsolutePercentageError' | 'MeanSquaredError' | 'MeanAbsoluteError' | 'MedianAbsoluteDeviation' | 'None'",
  'holdOutPeriod?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'noFcst?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'periodicity?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'rewindTimeFrame?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type RewindHyperparameterResponseSchema = typeof RewindHyperparameterResponseSchema.infer

export const RewindTimeSeriesResponseSchema = type({
  'customerError?': 'number | null',
  'errorDiff?': 'number | null',
  'icueError?': 'number',
  'timeSeries?': 'string | null',
  'totalCost?': 'number | null',
  'useIcue?': 'boolean | null',
  '+': 'reject',
})

export type RewindTimeSeriesResponseSchema = typeof RewindTimeSeriesResponseSchema.infer

export const RewindResponseSchema = type({
  'hyperparameters?': RewindHyperparameterResponseSchema,
  'timeSeries?': type(type(RewindTimeSeriesResponseSchema).array()).or('null'),
  'totalCost?': 'number',
  '+': 'reject',
})

export type RewindResponseSchema = typeof RewindResponseSchema.infer

export const TimeSeriesOutliersResponseSchema = type({
  'outliers?': type(type(OutlierResponseSchema).array()).or('null'),
  'timeSeriesId?': 'string | null',
  '+': 'reject',
})

export type TimeSeriesOutliersResponseSchema = typeof TimeSeriesOutliersResponseSchema.infer

export const ToggleRequestSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isActive?': 'boolean',
  '+': 'reject',
})

export type ToggleRequestSchema = typeof ToggleRequestSchema.infer

export const ToggleUserRequestSchema = type({
  'entityId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isActive?': 'boolean',
  '+': 'reject',
})

export type ToggleUserRequestSchema = typeof ToggleUserRequestSchema.infer
