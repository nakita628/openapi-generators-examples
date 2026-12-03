import { type } from 'arktype'

export const CitiesOrderSchema = type(
  "'city' | 'country' | 'firstUpdated' | 'lastUpdated'",
).describe('An enumeration.')

export type CitiesOrderSchema = typeof CitiesOrderSchema.infer

export const CitiesRowSchema = type({
  city: 'string',
  count: 'number.integer',
  'country?': 'string',
  firstUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  locations: 'number.integer',
  parameters: 'string[]',
})

export type CitiesRowSchema = typeof CitiesRowSchema.infer

export const CountriesOrderSchema = type(
  "'country' | 'firstUpdated' | 'lastUpdated' | 'locations' | 'count'",
).describe('An enumeration.')

export type CountriesOrderSchema = typeof CountriesOrderSchema.infer

export const CountriesRowSchema = type({
  cities: 'number.integer',
  code: 'string',
  count: 'number.integer',
  firstUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  locations: 'number.integer',
  name: 'string',
  parameters: 'string[]',
  sources: 'number.integer',
})

export type CountriesRowSchema = typeof CountriesRowSchema.infer

export const EntityTypesSchema = type("'government' | 'community' | 'research'").describe(
  'An enumeration.',
)

export type EntityTypesSchema = typeof EntityTypesSchema.infer

export const ValidationErrorSchema = type({ loc: 'string[]', msg: 'string', type: 'string' })

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationErrorSchema = typeof HTTPValidationErrorSchema.infer

export const LocationsOrderSchema = type(
  "'city' | 'country' | 'location' | 'sourceName' | 'firstUpdated' | 'lastUpdated' | 'count' | 'random'",
).describe('An enumeration.')

export type LocationsOrderSchema = typeof LocationsOrderSchema.infer

export const MeasOrderSchema = type("'city' | 'country' | 'location' | 'datetime'").describe(
  'An enumeration.',
)

export type MeasOrderSchema = typeof MeasOrderSchema.infer

export const MetaSchema = type({
  'found?': 'number.integer',
  'license?': 'string',
  'limit?': 'number.integer',
  'name?': 'string',
  'page?': 'number.integer',
  'website?': 'string',
})

export type MetaSchema = typeof MetaSchema.infer

export const OpenAQCitiesResultSchema = type({
  'meta?': MetaSchema,
  results: type(CitiesRowSchema).array(),
})

export type OpenAQCitiesResultSchema = typeof OpenAQCitiesResultSchema.infer

export const OpenAQCountriesResultSchema = type({
  'meta?': MetaSchema,
  results: type(CountriesRowSchema).array(),
})

export type OpenAQCountriesResultSchema = typeof OpenAQCountriesResultSchema.infer

export const ParametersRowSchema = type({
  description: 'string',
  displayName: 'string',
  id: 'number.integer',
  'isCore?': 'boolean',
  'maxColorValue?': 'number',
  name: 'string',
  preferredUnit: 'string',
})

export type ParametersRowSchema = typeof ParametersRowSchema.infer

export const OpenAQParametersResultSchema = type({
  'meta?': MetaSchema,
  results: type(ParametersRowSchema).array(),
})

export type OpenAQParametersResultSchema = typeof OpenAQParametersResultSchema.infer

export const ProjectParameterDetailsSchema = type({
  average: 'number',
  count: 'number.integer',
  'displayName?': 'string',
  firstUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastValue: 'number',
  locations: 'number.integer',
  parameter: 'string',
  parameterId: 'number.integer',
  unit: 'string',
})

export type ProjectParameterDetailsSchema = typeof ProjectParameterDetailsSchema.infer

export const ProjectsRowSchema = type({
  'bbox?': 'number[]',
  'countries?': 'string[]',
  'entity?': 'string',
  firstUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'number.integer',
  'isAnalysis?': 'boolean',
  'isMobile?': 'boolean',
  lastUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  locationIds: 'number.integer[]',
  locations: 'number.integer',
  measurements: 'number.integer',
  name: 'string',
  parameters: type(ProjectParameterDetailsSchema).array(),
  'sensorType?': 'string',
  'sources?': 'unknown[]',
  subtitle: 'string',
})

export type ProjectsRowSchema = typeof ProjectsRowSchema.infer

export const OpenAQProjectsResultSchema = type({
  'meta?': MetaSchema,
  results: type(ProjectsRowSchema).array(),
})

export type OpenAQProjectsResultSchema = typeof OpenAQProjectsResultSchema.infer

export const OpenAQResultSchema = type({ 'meta?': MetaSchema, 'results?': 'unknown[]' })

export type OpenAQResultSchema = typeof OpenAQResultSchema.infer

export const ProjectsOrderSchema = type(
  "'id' | 'name' | 'subtitle' | 'firstUpdated' | 'lastUpdated'",
).describe('An enumeration.')

export type ProjectsOrderSchema = typeof ProjectsOrderSchema.infer

export const SensorTypesSchema = type("'reference grade' | 'low-cost sensor'").describe(
  'An enumeration.',
)

export type SensorTypesSchema = typeof SensorTypesSchema.infer

export const SortSchema = type("'asc' | 'desc'").describe('An enumeration.')

export type SortSchema = typeof SortSchema.infer

export const SourcesOrderSchema = type("'sourceName' | 'firstUpdated' | 'lastUpdated'").describe(
  'An enumeration.',
)

export type SourcesOrderSchema = typeof SourcesOrderSchema.infer

export const SourcesV1OrderSchema = type("'name'").describe('An enumeration.')

export type SourcesV1OrderSchema = typeof SourcesV1OrderSchema.infer

export const SpatialSchema = type("'country' | 'location' | 'project' | 'total'").describe(
  'An enumeration.',
)

export type SpatialSchema = typeof SpatialSchema.infer

export const TemporalSchema = type(
  "'day' | 'month' | 'year' | 'moy' | 'dow' | 'hour' | 'hod'",
).describe('An enumeration.')

export type TemporalSchema = typeof TemporalSchema.infer

export const TileJSONSchema = type({
  'attribution?': 'string',
  'bounds?': 'number[]',
  'data?': 'string[]',
  'description?': 'string',
  'grids?': 'string[]',
  'legend?': 'string',
  'maxzoom?': 'number.integer >= 0 & number.integer <= 30',
  'minzoom?': 'number.integer >= 0 & number.integer <= 30',
  'name?': 'string',
  'scheme?': 'string',
  'template?': 'string',
  'tilejson?': 'string',
  tiles: 'string[]',
  'version?': 'string',
}).describe('TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0')

export type TileJSONSchema = typeof TileJSONSchema.infer
