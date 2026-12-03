import * as z from 'zod'

export const CitiesOrderSchema = z
  .enum(['city', 'country', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })

export type CitiesOrderSchema = z.infer<typeof CitiesOrderSchema>

export const CitiesRowSchema = z.object({
  city: z.string(),
  count: z.int(),
  country: z.string().exactOptional(),
  firstUpdated: z.iso.datetime({ offset: true }),
  lastUpdated: z.iso.datetime({ offset: true }),
  locations: z.int(),
  parameters: z.array(z.string()),
})

export type CitiesRowSchema = z.infer<typeof CitiesRowSchema>

export const CountriesOrderSchema = z
  .enum(['country', 'firstUpdated', 'lastUpdated', 'locations', 'count'])
  .meta({ description: 'An enumeration.' })

export type CountriesOrderSchema = z.infer<typeof CountriesOrderSchema>

export const CountriesRowSchema = z.object({
  cities: z.int(),
  code: z.string(),
  count: z.int(),
  firstUpdated: z.iso.datetime({ offset: true }),
  lastUpdated: z.iso.datetime({ offset: true }),
  locations: z.int(),
  name: z.string(),
  parameters: z.array(z.string()),
  sources: z.int(),
})

export type CountriesRowSchema = z.infer<typeof CountriesRowSchema>

export const EntityTypesSchema = z
  .enum(['government', 'community', 'research'])
  .meta({ description: 'An enumeration.' })

export type EntityTypesSchema = z.infer<typeof EntityTypesSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationErrorSchema = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationErrorSchema = z.infer<typeof HTTPValidationErrorSchema>

export const LocationsOrderSchema = z
  .enum([
    'city',
    'country',
    'location',
    'sourceName',
    'firstUpdated',
    'lastUpdated',
    'count',
    'random',
  ])
  .meta({ description: 'An enumeration.' })

export type LocationsOrderSchema = z.infer<typeof LocationsOrderSchema>

export const MeasOrderSchema = z
  .enum(['city', 'country', 'location', 'datetime'])
  .meta({ description: 'An enumeration.' })

export type MeasOrderSchema = z.infer<typeof MeasOrderSchema>

export const MetaSchema = z.object({
  found: z.int().default(0).exactOptional(),
  license: z.string().default('CC BY 4.0d').exactOptional(),
  limit: z.int().default(100).exactOptional(),
  name: z.string().default('openaq-api').exactOptional(),
  page: z.int().default(1).exactOptional(),
  website: z.string().default('/').exactOptional(),
})

export type MetaSchema = z.infer<typeof MetaSchema>

export const OpenAQCitiesResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(CitiesRowSchema),
})

export type OpenAQCitiesResultSchema = z.infer<typeof OpenAQCitiesResultSchema>

export const OpenAQCountriesResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(CountriesRowSchema),
})

export type OpenAQCountriesResultSchema = z.infer<typeof OpenAQCountriesResultSchema>

export const ParametersRowSchema = z.object({
  description: z.string(),
  displayName: z.string(),
  id: z.int(),
  isCore: z.boolean().exactOptional(),
  maxColorValue: z.number().exactOptional(),
  name: z.string(),
  preferredUnit: z.string(),
})

export type ParametersRowSchema = z.infer<typeof ParametersRowSchema>

export const OpenAQParametersResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(ParametersRowSchema),
})

export type OpenAQParametersResultSchema = z.infer<typeof OpenAQParametersResultSchema>

export const ProjectParameterDetailsSchema = z.object({
  average: z.number(),
  count: z.int(),
  displayName: z.string().exactOptional(),
  firstUpdated: z.iso.datetime({ offset: true }),
  lastUpdated: z.iso.datetime({ offset: true }),
  lastValue: z.number(),
  locations: z.int(),
  parameter: z.string(),
  parameterId: z.int(),
  unit: z.string(),
})

export type ProjectParameterDetailsSchema = z.infer<typeof ProjectParameterDetailsSchema>

export const ProjectsRowSchema = z.object({
  bbox: z.array(z.number()).exactOptional(),
  countries: z.array(z.string()).exactOptional(),
  entity: z.string().exactOptional(),
  firstUpdated: z.iso.datetime({ offset: true }),
  id: z.int(),
  isAnalysis: z.boolean().exactOptional(),
  isMobile: z.boolean().exactOptional(),
  lastUpdated: z.iso.datetime({ offset: true }),
  locationIds: z.array(z.int()),
  locations: z.int(),
  measurements: z.int(),
  name: z.string(),
  parameters: z.array(ProjectParameterDetailsSchema),
  sensorType: z.string().exactOptional(),
  sources: z.array(z.any()).exactOptional(),
  subtitle: z.string(),
})

export type ProjectsRowSchema = z.infer<typeof ProjectsRowSchema>

export const OpenAQProjectsResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(ProjectsRowSchema),
})

export type OpenAQProjectsResultSchema = z.infer<typeof OpenAQProjectsResultSchema>

export const OpenAQResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(z.any()).default([]).exactOptional(),
})

export type OpenAQResultSchema = z.infer<typeof OpenAQResultSchema>

export const ProjectsOrderSchema = z
  .enum(['id', 'name', 'subtitle', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })

export type ProjectsOrderSchema = z.infer<typeof ProjectsOrderSchema>

export const SensorTypesSchema = z
  .enum(['reference grade', 'low-cost sensor'])
  .meta({ description: 'An enumeration.' })

export type SensorTypesSchema = z.infer<typeof SensorTypesSchema>

export const SortSchema = z.enum(['asc', 'desc']).meta({ description: 'An enumeration.' })

export type SortSchema = z.infer<typeof SortSchema>

export const SourcesOrderSchema = z
  .enum(['sourceName', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })

export type SourcesOrderSchema = z.infer<typeof SourcesOrderSchema>

export const SourcesV1OrderSchema = z.literal('name').meta({ description: 'An enumeration.' })

export type SourcesV1OrderSchema = z.infer<typeof SourcesV1OrderSchema>

export const SpatialSchema = z
  .enum(['country', 'location', 'project', 'total'])
  .meta({ description: 'An enumeration.' })

export type SpatialSchema = z.infer<typeof SpatialSchema>

export const TemporalSchema = z
  .enum(['day', 'month', 'year', 'moy', 'dow', 'hour', 'hod'])
  .meta({ description: 'An enumeration.' })

export type TemporalSchema = z.infer<typeof TemporalSchema>

export const TileJSONSchema = z
  .object({
    attribution: z.string().exactOptional(),
    bounds: z.array(z.number()).default([-180, -90, 180, 90]).exactOptional(),
    data: z.array(z.string()).default([]).exactOptional(),
    description: z.string().exactOptional(),
    grids: z.array(z.string()).default([]).exactOptional(),
    legend: z.string().exactOptional(),
    maxzoom: z.int().min(0).max(30).default(30).exactOptional(),
    minzoom: z.int().min(0).max(30).default(0).exactOptional(),
    name: z.string().exactOptional(),
    scheme: z.string().default('xyz').exactOptional(),
    template: z.string().exactOptional(),
    tilejson: z.string().default('2.2.0').exactOptional(),
    tiles: z.array(z.string()),
    version: z.string().default('1.0.0').exactOptional(),
  })
  .meta({
    description:
      'TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0',
  })

export type TileJSONSchema = z.infer<typeof TileJSONSchema>
