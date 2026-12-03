import { type } from 'arktype'

export const AreaSchema = type({
  Description: 'string',
  'Id?': 'string',
  Name: 'string',
  XLatitude: type('string').and(
    /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
  ),
  XLongitude: type('string').and(
    /^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/,
  ),
  YLatitude: type('string').and(
    /^(\+|-)?(?:180(?:(?:\.0{1,6})?)|(?:[0-9]|[1-9][0-9]|1[0-7][0-9])(?:(?:\.[0-9]{1,15})?))$/,
  ),
  YLongitude: type('string').and(
    /^(\+|-)?(?:90(?:(?:\.0{1,6})?)|(?:[0-9]|[1-8][0-9])(?:(?:\.[0-9]{1,15})?))$/,
  ),
})

export type AreaSchema = typeof AreaSchema.infer

export const AreaResponseSchema = type({
  'areas?': type(AreaSchema).array(),
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AreaResponseSchema = typeof AreaResponseSchema.infer

export const QualitiesSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type QualitiesSchema = typeof QualitiesSchema.infer

export const DailyQualityResponseSchema = type({
  'Qualities?': type(QualitiesSchema).array(),
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DailyQualityResponseSchema = typeof DailyQualityResponseSchema.infer

export const ObjectSchema = type({})

export type ObjectSchema = typeof ObjectSchema.infer

export const OverallQualityResponseSchema = type({
  'data_quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'end_date?': 'string',
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sites?': 'string',
  'start_date?': 'string',
})

export type OverallQualityResponseSchema = typeof OverallQualityResponseSchema.infer

export const SiteResultSchema = type({
  'Description?': 'string',
  'Id?': 'string',
  'Latitude?': 'number',
  'Longitude?': 'number',
  'Name?': 'string',
  'Status?': 'string',
})

export type SiteResultSchema = typeof SiteResultSchema.infer

export const SiteResponseSchema = type({
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sites?': type(SiteResultSchema).array(),
})

export type SiteResponseSchema = typeof SiteResponseSchema.infer

export const SiteTypeSchema = type({ 'Description?': 'string', 'Id?': 'string' })

export type SiteTypeSchema = typeof SiteTypeSchema.infer

export const SitesSchema = type({
  'Active?': 'boolean[]',
  'Description?': 'string[]',
  'Id?': 'string[]',
  'Lattitude?': 'number[]',
  'Longitude?': 'number[]',
  'SiteId?': 'string[]',
})

export type SitesSchema = typeof SitesSchema.infer

export const SiteTypeLayerSchema = type({ 'Sites?': type(SitesSchema).array() })

export type SiteTypeLayerSchema = typeof SiteTypeLayerSchema.infer

export const SiteTypeResponseSchema = type({
  'row_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sitetypes?': type(SiteTypeSchema).array(),
})

export type SiteTypeResponseSchema = typeof SiteTypeResponseSchema.infer
