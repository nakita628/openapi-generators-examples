import * as v from 'valibot'

export const CitiesOrderSchema = v.pipe(
  v.picklist(['city', 'country', 'firstUpdated', 'lastUpdated']),
  v.description('An enumeration.'),
)

export type CitiesOrderSchema = v.InferOutput<typeof CitiesOrderSchema>

export const CitiesRowSchema = v.object({
  city: v.string(),
  count: v.pipe(v.number(), v.integer()),
  country: v.optional(v.string()),
  firstUpdated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastUpdated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  locations: v.pipe(v.number(), v.integer()),
  parameters: v.array(v.string()),
})

export type CitiesRowSchema = v.InferOutput<typeof CitiesRowSchema>

export const CountriesOrderSchema = v.pipe(
  v.picklist(['country', 'firstUpdated', 'lastUpdated', 'locations', 'count']),
  v.description('An enumeration.'),
)

export type CountriesOrderSchema = v.InferOutput<typeof CountriesOrderSchema>

export const CountriesRowSchema = v.object({
  cities: v.pipe(v.number(), v.integer()),
  code: v.string(),
  count: v.pipe(v.number(), v.integer()),
  firstUpdated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastUpdated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  locations: v.pipe(v.number(), v.integer()),
  name: v.string(),
  parameters: v.array(v.string()),
  sources: v.pipe(v.number(), v.integer()),
})

export type CountriesRowSchema = v.InferOutput<typeof CountriesRowSchema>

export const EntityTypesSchema = v.pipe(
  v.picklist(['government', 'community', 'research']),
  v.description('An enumeration.'),
)

export type EntityTypesSchema = v.InferOutput<typeof EntityTypesSchema>

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationErrorSchema = v.InferOutput<typeof HTTPValidationErrorSchema>

export const LocationsOrderSchema = v.pipe(
  v.picklist([
    'city',
    'country',
    'location',
    'sourceName',
    'firstUpdated',
    'lastUpdated',
    'count',
    'random',
  ]),
  v.description('An enumeration.'),
)

export type LocationsOrderSchema = v.InferOutput<typeof LocationsOrderSchema>

export const MeasOrderSchema = v.pipe(
  v.picklist(['city', 'country', 'location', 'datetime']),
  v.description('An enumeration.'),
)

export type MeasOrderSchema = v.InferOutput<typeof MeasOrderSchema>

export const MetaSchema = v.object({
  found: v.optional(v.pipe(v.number(), v.integer()), 0),
  license: v.optional(v.string(), 'CC BY 4.0d'),
  limit: v.optional(v.pipe(v.number(), v.integer()), 100),
  name: v.optional(v.string(), 'openaq-api'),
  page: v.optional(v.pipe(v.number(), v.integer()), 1),
  website: v.optional(v.string(), '/'),
})

export type MetaSchema = v.InferOutput<typeof MetaSchema>

export const OpenAQCitiesResultSchema = v.object({
  meta: v.optional(MetaSchema, {
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }),
  results: v.array(CitiesRowSchema),
})

export type OpenAQCitiesResultSchema = v.InferOutput<typeof OpenAQCitiesResultSchema>

export const OpenAQCountriesResultSchema = v.object({
  meta: v.optional(MetaSchema, {
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }),
  results: v.array(CountriesRowSchema),
})

export type OpenAQCountriesResultSchema = v.InferOutput<typeof OpenAQCountriesResultSchema>

export const ParametersRowSchema = v.object({
  description: v.string(),
  displayName: v.string(),
  id: v.pipe(v.number(), v.integer()),
  isCore: v.optional(v.boolean()),
  maxColorValue: v.optional(v.number()),
  name: v.string(),
  preferredUnit: v.string(),
})

export type ParametersRowSchema = v.InferOutput<typeof ParametersRowSchema>

export const OpenAQParametersResultSchema = v.object({
  meta: v.optional(MetaSchema, {
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }),
  results: v.array(ParametersRowSchema),
})

export type OpenAQParametersResultSchema = v.InferOutput<typeof OpenAQParametersResultSchema>

export const ProjectParameterDetailsSchema = v.object({
  average: v.number(),
  count: v.pipe(v.number(), v.integer()),
  displayName: v.optional(v.string()),
  firstUpdated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastUpdated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastValue: v.number(),
  locations: v.pipe(v.number(), v.integer()),
  parameter: v.string(),
  parameterId: v.pipe(v.number(), v.integer()),
  unit: v.string(),
})

export type ProjectParameterDetailsSchema = v.InferOutput<typeof ProjectParameterDetailsSchema>

export const ProjectsRowSchema = v.object({
  bbox: v.optional(v.array(v.number())),
  countries: v.optional(v.array(v.string())),
  entity: v.optional(v.string()),
  firstUpdated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: v.pipe(v.number(), v.integer()),
  isAnalysis: v.optional(v.boolean()),
  isMobile: v.optional(v.boolean()),
  lastUpdated: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  locationIds: v.array(v.pipe(v.number(), v.integer())),
  locations: v.pipe(v.number(), v.integer()),
  measurements: v.pipe(v.number(), v.integer()),
  name: v.string(),
  parameters: v.array(ProjectParameterDetailsSchema),
  sensorType: v.optional(v.string()),
  sources: v.optional(v.array(v.any())),
  subtitle: v.string(),
})

export type ProjectsRowSchema = v.InferOutput<typeof ProjectsRowSchema>

export const OpenAQProjectsResultSchema = v.object({
  meta: v.optional(MetaSchema, {
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }),
  results: v.array(ProjectsRowSchema),
})

export type OpenAQProjectsResultSchema = v.InferOutput<typeof OpenAQProjectsResultSchema>

export const OpenAQResultSchema = v.object({
  meta: v.optional(MetaSchema, {
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }),
  results: v.optional(v.array(v.any()), []),
})

export type OpenAQResultSchema = v.InferOutput<typeof OpenAQResultSchema>

export const ProjectsOrderSchema = v.pipe(
  v.picklist(['id', 'name', 'subtitle', 'firstUpdated', 'lastUpdated']),
  v.description('An enumeration.'),
)

export type ProjectsOrderSchema = v.InferOutput<typeof ProjectsOrderSchema>

export const SensorTypesSchema = v.pipe(
  v.picklist(['reference grade', 'low-cost sensor']),
  v.description('An enumeration.'),
)

export type SensorTypesSchema = v.InferOutput<typeof SensorTypesSchema>

export const SortSchema = v.pipe(v.picklist(['asc', 'desc']), v.description('An enumeration.'))

export type SortSchema = v.InferOutput<typeof SortSchema>

export const SourcesOrderSchema = v.pipe(
  v.picklist(['sourceName', 'firstUpdated', 'lastUpdated']),
  v.description('An enumeration.'),
)

export type SourcesOrderSchema = v.InferOutput<typeof SourcesOrderSchema>

export const SourcesV1OrderSchema = v.pipe(v.literal('name'), v.description('An enumeration.'))

export type SourcesV1OrderSchema = v.InferOutput<typeof SourcesV1OrderSchema>

export const SpatialSchema = v.pipe(
  v.picklist(['country', 'location', 'project', 'total']),
  v.description('An enumeration.'),
)

export type SpatialSchema = v.InferOutput<typeof SpatialSchema>

export const TemporalSchema = v.pipe(
  v.picklist(['day', 'month', 'year', 'moy', 'dow', 'hour', 'hod']),
  v.description('An enumeration.'),
)

export type TemporalSchema = v.InferOutput<typeof TemporalSchema>

export const TileJSONSchema = v.pipe(
  v.object({
    attribution: v.optional(v.string()),
    bounds: v.optional(v.array(v.number()), [-180, -90, 180, 90]),
    data: v.optional(v.array(v.string()), []),
    description: v.optional(v.string()),
    grids: v.optional(v.array(v.string()), []),
    legend: v.optional(v.string()),
    maxzoom: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)), 30),
    minzoom: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)), 0),
    name: v.optional(v.string()),
    scheme: v.optional(v.string(), 'xyz'),
    template: v.optional(v.string()),
    tilejson: v.optional(v.string(), '2.2.0'),
    tiles: v.array(v.string()),
    version: v.optional(v.string(), '1.0.0'),
  }),
  v.description(
    'TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0',
  ),
)

export type TileJSONSchema = v.InferOutput<typeof TileJSONSchema>
