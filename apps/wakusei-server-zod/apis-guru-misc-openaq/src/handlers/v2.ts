import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CitiesOrderSchema,
  CountriesOrderSchema,
  EntityTypesSchema,
  LocationsOrderSchema,
  MeasOrderSchema,
  OpenAQCitiesResultSchema,
  OpenAQCountriesResultSchema,
  OpenAQParametersResultSchema,
  OpenAQProjectsResultSchema,
  OpenAQResultSchema,
  ProjectsOrderSchema,
  SensorTypesSchema,
  SortSchema,
  SourcesOrderSchema,
  SpatialSchema,
  TemporalSchema,
  TileJSONSchema,
} from '../components'

export const getV2Averages = os
  .route({
    method: 'GET',
    path: '/v2/averages',
    tags: ['v2'],
    summary: 'Averages V2 Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      date_from: z
        .union([z.iso.datetime({ offset: true }), z.iso.date()])
        .default('2000-01-01T00:00:00+00:00')
        .exactOptional(),
      date_to: z
        .union([z.iso.datetime({ offset: true }), z.iso.date()])
        .default('2021-08-23T09:48:00+00:00')
        .exactOptional(),
      parameter_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parameter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      unit: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('desc').meta({ description: 'Define sort order.' }).exactOptional(),
      spatial: SpatialSchema,
      temporal: TemporalSchema,
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      group: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Cities = os
  .route({
    method: 'GET',
    path: '/v2/cities',
    tags: ['v2'],
    summary: 'Provides a simple listing of cities within the platform',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      city: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        })
        .exactOptional(),
      order_by: CitiesOrderSchema.default('city')
        .meta({ description: 'Order by a field' })
        .exactOptional(),
      entity: z.string().exactOptional(),
    }),
  )
  .output(OpenAQCitiesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Countries = os
  .route({
    method: 'GET',
    path: '/v2/countries',
    tags: ['v2'],
    summary: 'Countries Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(200)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      order_by: CountriesOrderSchema.default('country').exactOptional(),
    }),
  )
  .output(OpenAQCountriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CountriesCountryId = os
  .route({
    method: 'GET',
    path: '/v2/countries/{country_id}',
    tags: ['v2'],
    summary: 'Countries Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(200)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      order_by: CountriesOrderSchema.default('country').exactOptional(),
    }),
  )
  .output(OpenAQCountriesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Latest = os
  .route({
    method: 'GET',
    path: '/v2/latest',
    tags: ['v2'],
    summary: 'Latest Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
      has_geo: z.stringbool().exactOptional(),
      parameter_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parameter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      unit: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      coordinates: z
        .string()
        .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(1000)
        .exactOptional(),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      city: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        })
        .exactOptional(),
      location_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      order_by: LocationsOrderSchema.default('lastUpdated')
        .meta({ description: 'Order by a field' })
        .exactOptional(),
      isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
      isAnalysis: z
        .stringbool()
        .meta({
          description:
            'Data is the product of a previous analysis/aggregation and not raw measurements',
        })
        .exactOptional(),
      sourceName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Name of the data source' })
        .exactOptional(),
      entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
      sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
      modelName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Model Name of Sensor' })
        .exactOptional(),
      manufacturerName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Manufacturer of Sensor' })
        .exactOptional(),
      dumpRaw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LatestLocationId = os
  .route({
    method: 'GET',
    path: '/v2/latest/{location_id}',
    tags: ['v2'],
    summary: 'Latest Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      location_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
      has_geo: z.stringbool().exactOptional(),
      parameter_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parameter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      unit: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      coordinates: z
        .string()
        .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(1000)
        .exactOptional(),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      city: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        })
        .exactOptional(),
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      order_by: LocationsOrderSchema.default('lastUpdated')
        .meta({ description: 'Order by a field' })
        .exactOptional(),
      isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
      isAnalysis: z
        .stringbool()
        .meta({
          description:
            'Data is the product of a previous analysis/aggregation and not raw measurements',
        })
        .exactOptional(),
      sourceName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Name of the data source' })
        .exactOptional(),
      entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
      sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
      modelName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Model Name of Sensor' })
        .exactOptional(),
      manufacturerName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Manufacturer of Sensor' })
        .exactOptional(),
      dumpRaw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Locations = os
  .route({
    method: 'GET',
    path: '/v2/locations',
    tags: ['v2'],
    summary: 'Locations Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
      has_geo: z.stringbool().exactOptional(),
      parameter_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parameter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      unit: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      coordinates: z
        .string()
        .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(1000)
        .exactOptional(),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      city: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        })
        .exactOptional(),
      location_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      order_by: LocationsOrderSchema.default('lastUpdated')
        .meta({ description: 'Order by a field' })
        .exactOptional(),
      isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
      isAnalysis: z
        .stringbool()
        .meta({
          description:
            'Data is the product of a previous analysis/aggregation and not raw measurements',
        })
        .exactOptional(),
      sourceName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Name of the data source' })
        .exactOptional(),
      entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
      sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
      modelName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Model Name of Sensor' })
        .exactOptional(),
      manufacturerName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Manufacturer of Sensor' })
        .exactOptional(),
      dumpRaw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationsTilesMobileGeneralizedTilesJson = os
  .route({
    method: 'GET',
    path: '/v2/locations/tiles/mobile-generalized/tiles.json',
    tags: ['v2'],
    summary: 'Mobilegentilejson',
    successDescription: 'Return a tilejson',
  })
  .output(TileJSONSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationsTilesMobileGeneralizedZXYPbf = os
  .route({
    method: 'GET',
    path: '/v2/locations/tiles/mobile-generalized/{z}/{x}/{y}.pbf',
    tags: ['v2'],
    summary: 'Get Mobilegentile',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      z: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      x: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      y: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parameter: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.string(),
        ])
        .exactOptional(),
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .meta({ description: 'limit data to location id' })
        .exactOptional(),
      lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      isMobile: z.stringbool().exactOptional(),
      project: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      isAnalysis: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationsTilesMobileTilesJson = os
  .route({
    method: 'GET',
    path: '/v2/locations/tiles/mobile/tiles.json',
    tags: ['v2'],
    summary: 'Mobiletilejson',
    successDescription: 'Return a tilejson',
  })
  .output(TileJSONSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationsTilesMobileZXYPbf = os
  .route({
    method: 'GET',
    path: '/v2/locations/tiles/mobile/{z}/{x}/{y}.pbf',
    tags: ['v2'],
    summary: 'Get Mobiletile',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      z: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      x: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      y: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      dateFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
      dateTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
      parameter: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.string(),
        ])
        .exactOptional(),
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .meta({ description: 'limit data to location id' })
        .exactOptional(),
      lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      isMobile: z.stringbool().exactOptional(),
      project: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      isAnalysis: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationsTilesTilesJson = os
  .route({
    method: 'GET',
    path: '/v2/locations/tiles/tiles.json',
    tags: ['v2'],
    summary: 'Tilejson',
    successDescription: 'Return a tilejson',
  })
  .output(TileJSONSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationsTilesViewer = os
  .route({
    method: 'GET',
    path: '/v2/locations/tiles/viewer',
    tags: ['v2'],
    summary: 'Demo',
    successDescription: 'Successful Response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationsTilesZXYPbf = os
  .route({
    method: 'GET',
    path: '/v2/locations/tiles/{z}/{x}/{y}.pbf',
    tags: ['v2'],
    summary: 'Get Tile',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      z: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      x: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      y: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      parameter: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.string(),
        ])
        .exactOptional(),
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .meta({ description: 'limit data to location id' })
        .exactOptional(),
      lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
      isMobile: z.stringbool().exactOptional(),
      project: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      isAnalysis: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2LocationsLocationId = os
  .route({
    method: 'GET',
    path: '/v2/locations/{location_id}',
    tags: ['v2'],
    summary: 'Locations Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      location_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
      has_geo: z.stringbool().exactOptional(),
      parameter_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parameter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      unit: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      coordinates: z
        .string()
        .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(1000)
        .exactOptional(),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      city: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        })
        .exactOptional(),
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      order_by: LocationsOrderSchema.default('lastUpdated')
        .meta({ description: 'Order by a field' })
        .exactOptional(),
      isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
      isAnalysis: z
        .stringbool()
        .meta({
          description:
            'Data is the product of a previous analysis/aggregation and not raw measurements',
        })
        .exactOptional(),
      sourceName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Name of the data source' })
        .exactOptional(),
      entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
      sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
      modelName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Model Name of Sensor' })
        .exactOptional(),
      manufacturerName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Manufacturer of Sensor' })
        .exactOptional(),
      dumpRaw: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Manufacturers = os
  .route({
    method: 'GET',
    path: '/v2/manufacturers',
    tags: ['v2'],
    summary: 'Mfr Get',
    successDescription: 'Successful Response',
  })
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Measurements = os
  .route({
    method: 'GET',
    path: '/v2/measurements',
    tags: ['v2'],
    summary: 'Measurements Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      date_from: z
        .union([z.iso.datetime({ offset: true }), z.iso.date()])
        .default('2000-01-01T00:00:00+00:00')
        .exactOptional(),
      date_to: z
        .union([z.iso.datetime({ offset: true }), z.iso.date()])
        .default('2021-08-23T09:48:00+00:00')
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('desc').exactOptional(),
      has_geo: z.stringbool().exactOptional(),
      parameter_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parameter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      unit: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      coordinates: z
        .string()
        .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(1000)
        .exactOptional(),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      city: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
        })
        .exactOptional(),
      location_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      location: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      order_by: MeasOrderSchema.default('datetime').exactOptional(),
      isMobile: z.stringbool().exactOptional(),
      isAnalysis: z.stringbool().exactOptional(),
      project: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      entity: EntityTypesSchema.exactOptional(),
      sensorType: SensorTypesSchema.exactOptional(),
      value_from: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      value_to: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      include_fields: z.string().exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Models = os
  .route({
    method: 'GET',
    path: '/v2/models',
    tags: ['v2'],
    summary: 'Model Get',
    successDescription: 'Successful Response',
  })
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Parameters = os
  .route({
    method: 'GET',
    path: '/v2/parameters',
    tags: ['v2'],
    summary: 'Parameters Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
      sourceName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sourceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      sourceSlug: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      order_by: z.union([z.string(), z.string(), z.string()]).default('id').exactOptional(),
    }),
  )
  .output(OpenAQParametersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Projects = os
  .route({
    method: 'GET',
    path: '/v2/projects',
    tags: ['v2'],
    summary: 'Projects Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
      parameter_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parameter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      unit: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      project_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      project: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      order_by: ProjectsOrderSchema.default('lastUpdated').exactOptional(),
      isMobile: z.stringbool().exactOptional(),
      isAnalysis: z.stringbool().exactOptional(),
      entity: z.string().exactOptional(),
      sensorType: z.string().exactOptional(),
      sourceName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(OpenAQProjectsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/v2/projects/{project_id}',
    tags: ['v2'],
    summary: 'Projects Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      project_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      country_id: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z]/)
        .length(2)
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
        })
        .exactOptional(),
      country: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          ),
        )
        .meta({
          description:
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
      parameter_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      parameter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      unit: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      project: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().positive().max(2147483647),
              ),
              z.string(),
            ]),
          ),
        )
        .exactOptional(),
      order_by: ProjectsOrderSchema.default('lastUpdated').exactOptional(),
      isMobile: z.stringbool().exactOptional(),
      isAnalysis: z.stringbool().exactOptional(),
      entity: z.string().exactOptional(),
      sensorType: z.string().exactOptional(),
      sourceName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(OpenAQProjectsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Sources = os
  .route({
    method: 'GET',
    path: '/v2/sources',
    tags: ['v2'],
    summary: 'Sources Get',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(100000),
        )
        .default(100)
        .meta({ description: 'Change the number of results returned.' })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().positive().max(6000),
        )
        .default(1)
        .meta({ description: 'Paginate through results.' })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .default(0)
        .exactOptional(),
      sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
      sourceName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sourceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      sourceSlug: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      order_by: SourcesOrderSchema.default('sourceName').exactOptional(),
    }),
  )
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2SourcesReadmeSlug = os
  .route({
    method: 'GET',
    path: '/v2/sources/readme/{slug}',
    tags: ['v2'],
    summary: 'Readme Get',
    successDescription: 'Successful Response',
  })
  .input(z.object({ slug: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Summary = os
  .route({
    method: 'GET',
    path: '/v2/summary',
    tags: ['v2'],
    summary: 'Summary Get',
    successDescription: 'Successful Response',
  })
  .output(OpenAQResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
