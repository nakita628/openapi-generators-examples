import { type } from 'arktype'

export const IntervalSchema = type({
  'change?': 'number | null',
  'changePercent?': 'number | null',
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'high?': 'number | null',
  'last?': 'number | null',
  'low?': 'number | null',
  'open?': 'number | null',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type IntervalSchema = typeof IntervalSchema.infer

export const IntervalCollectionSchema = type({
  'baseCurrency?': 'string | null',
  'intervals?': type(type(IntervalSchema).array()).or('null'),
  'name?': 'string | null',
  'symbol?': 'string | null',
  '+': 'reject',
})

export type IntervalCollectionSchema = typeof IntervalCollectionSchema.infer

export const IntervalCollectionResponseSchema = type({
  'data?': IntervalCollectionSchema,
  'error?': 'string | null',
  'requestedCurrency?': 'string | null',
  'requestedSymbol?': 'string | null',
  'requestedUnitOfMeasure?': 'string | null',
  'success?': 'boolean',
  '+': 'reject',
})

export type IntervalCollectionResponseSchema = typeof IntervalCollectionResponseSchema.infer

export const RateSchema = type({
  'symbol?': 'string | null',
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'value?': 'number | null',
  '+': 'reject',
})

export type RateSchema = typeof RateSchema.infer

export const RateResponseSchema = type({
  'data?': RateSchema,
  'error?': 'string | null',
  'requestedCurrency?': 'string | null',
  'requestedSymbol?': 'string | null',
  'requestedUnitOfMeasure?': 'string | null',
  'success?': 'boolean',
  '+': 'reject',
})

export type RateResponseSchema = typeof RateResponseSchema.infer

export const SummarySchema = type({
  'ask?': 'number | null',
  'baseCurrency?': 'string | null',
  'bid?': 'number | null',
  'fiftyTwoWeekHigh?': 'number | null',
  'fiftyTwoWeekLow?': 'number | null',
  'fiftyTwoWeekPercentChange?': 'number | null',
  'fourWeekPercentChange?': 'number | null',
  'high?': 'number | null',
  'last?': 'number | null',
  'low?': 'number | null',
  'oneDayChange?': 'number | null',
  'oneDayPercentChange?': 'number | null',
  'oneDayValue?': 'number | null',
  'open?': 'number | null',
  'symbol?': 'string | null',
  'timeStamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'twelveWeekPercentChange?': 'number | null',
  'yearToDatePercentChange?': 'number | null',
  '+': 'reject',
})

export type SummarySchema = typeof SummarySchema.infer

export const SummaryResponseSchema = type({
  'data?': SummarySchema,
  'error?': 'string | null',
  'requestedCurrency?': 'string | null',
  'requestedSymbol?': 'string | null',
  'requestedUnitOfMeasure?': 'string | null',
  'success?': 'boolean',
  '+': 'reject',
})

export type SummaryResponseSchema = typeof SummaryResponseSchema.infer
