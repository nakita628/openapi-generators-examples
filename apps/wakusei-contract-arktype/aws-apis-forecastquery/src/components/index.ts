import { type } from 'arktype'

export const TimestampSchema = type('string')

export type TimestampSchema = typeof TimestampSchema.infer

export const DoubleSchema = type('number')

export type DoubleSchema = typeof DoubleSchema.infer

export const DataPointSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the specific forecast.'),
  ),
  'Value?': type(DoubleSchema).and(type('unknown').describe('The forecast value.')),
}).describe('The forecast value for a specific date. Part of the <a>Forecast</a> object.')

export type DataPointSchema = typeof DataPointSchema.infer

export const TimeSeriesSchema = type(DataPointSchema).array()

export type TimeSeriesSchema = typeof TimeSeriesSchema.infer

export const PredictionsSchema = type({ '[string]': TimeSeriesSchema })

export type PredictionsSchema = typeof PredictionsSchema.infer

export const ForecastSchema = type({
  'Predictions?': type(PredictionsSchema).and(
    type('unknown').describe(
      '<p>The forecast.</p> <p>The <i>string</i> of the string-to-array map is one of the following values:</p> <ul> <li> <p>p10</p> </li> <li> <p>p50</p> </li> <li> <p>p90</p> </li> </ul> <p>The default setting is <code>["0.1", "0.5", "0.9"]</code>. Use the optional <code>ForecastTypes</code> parameter of the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateForecast.html">CreateForecast</a> operation to change the values. The values will vary depending on how this is set, with a minimum of <code>1</code> and a maximum of <code>5.</code> </p>',
    ),
  ),
}).describe(
  'Provides information about a forecast. Returned as part of the <a>QueryForecast</a> response.',
)

export type ForecastSchema = typeof ForecastSchema.infer

export const QueryForecastResponseSchema = type({
  'Forecast?': type(ForecastSchema).and(type('unknown').describe('The forecast.')),
})

export type QueryForecastResponseSchema = typeof QueryForecastResponseSchema.infer

export const ArnSchema = type('string')
  .and(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ArnSchema = typeof ArnSchema.infer

export const DateTimeSchema = type('string')

export type DateTimeSchema = typeof DateTimeSchema.infer

export const AttributeValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type AttributeValueSchema = typeof AttributeValueSchema.infer

export const FiltersSchema = type({ '[string]': AttributeValueSchema })

export type FiltersSchema = typeof FiltersSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

export const QueryForecastRequestSchema = type({
  ForecastArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the forecast to query.'),
  ),
  'StartDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The start date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
    ),
  ),
  'EndDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The end date for the forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
    ),
  ),
  Filters: type(FiltersSchema).and(
    type('unknown').describe(
      '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateForecastExportJob.html">CreateForecastExportJob</a> operation.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
})

export type QueryForecastRequestSchema = typeof QueryForecastRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseExceptionSchema = typeof ResourceInUseExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputExceptionSchema = typeof InvalidInputExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenExceptionSchema = typeof InvalidNextTokenExceptionSchema.infer

export const QueryWhatIfForecastResponseSchema = type({ 'Forecast?': ForecastSchema })

export type QueryWhatIfForecastResponseSchema = typeof QueryWhatIfForecastResponseSchema.infer

export const LongArnSchema = type('string')
  .and(/arn:([a-z\d-]+):forecast:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type LongArnSchema = typeof LongArnSchema.infer

export const QueryWhatIfForecastRequestSchema = type({
  WhatIfForecastArn: type(LongArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the what-if forecast to query.'),
  ),
  'StartDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The start date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T08:00:00.",
    ),
  ),
  'EndDate?': type(DateTimeSchema).and(
    type('unknown').describe(
      "The end date for the what-if forecast. Specify the date using this format: yyyy-MM-dd'T'HH:mm:ss (ISO 8601 format). For example, 2015-01-01T20:00:00. ",
    ),
  ),
  Filters: type(FiltersSchema).and(
    type('unknown').describe(
      '<p>The filtering criteria to apply when retrieving the forecast. For example, to get the forecast for <code>client_21</code> in the electricity usage dataset, specify the following:</p> <p> <code>{"item_id" : "client_21"}</code> </p> <p>To get the full what-if forecast, use the <a href="https://docs.aws.amazon.com/en_us/forecast/latest/dg/API_CreateWhatIfForecastExport.html">CreateForecastExportJob</a> operation.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
})

export type QueryWhatIfForecastRequestSchema = typeof QueryWhatIfForecastRequestSchema.infer

export const AttributeNameSchema = type('string')
  .and(/^[a-zA-Z0-9\_\-]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AttributeNameSchema = typeof AttributeNameSchema.infer

export const StatisticSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
)

export type StatisticSchema = typeof StatisticSchema.infer
