import { oc } from '@orpc/contract'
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
  SourcesV1OrderSchema,
  SpatialSchema,
  TemporalSchema,
  TileJSONSchema,
} from './components'

export const contract = {
  getFaviconIco: oc
    .route({
      method: 'GET',
      path: '/favicon.ico',
      summary: 'Favico',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getPing: oc
    .route({
      method: 'GET',
      path: '/ping',
      summary: 'Pong',
      description:
        'Sanity check.\nThis will let the user know that the service is operational.\nAnd this path operation will:\n* show a lifesign',
      successDescription: 'Successful Response',
    })
    .output(z.any()),
  getV1Cities: oc
    .route({
      method: 'GET',
      path: '/v1/cities',
      tags: ['v1'],
      summary: 'Provides a simple listing of cities within the platform',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQCitiesResultSchema),
  getV1Countries: oc
    .route({
      method: 'GET',
      path: '/v1/countries',
      tags: ['v1'],
      summary: 'Countries Getv1',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(200)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQCountriesResultSchema),
  getV1CountriesCountryId: oc
    .route({
      method: 'GET',
      path: '/v1/countries/{country_id}',
      tags: ['v1'],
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(200)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQCountriesResultSchema),
  getV1Latest: oc
    .route({
      method: 'GET',
      path: '/v1/latest',
      tags: ['v1'],
      summary: 'Latest V1 Get',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV1LatestLocationId: oc
    .route({
      method: 'GET',
      path: '/v1/latest/{location_id}',
      tags: ['v1'],
      summary: 'Latest V1 Get',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV1Locations: oc
    .route({
      method: 'GET',
      path: '/v1/locations',
      tags: ['v1'],
      summary: 'Locationsv1 Get',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV1LocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/v1/locations/{location_id}',
      tags: ['v1'],
      summary: 'Locationsv1 Get',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV1Measurements: oc
    .route({
      method: 'GET',
      path: '/v1/measurements',
      tags: ['v1'],
      summary: 'Measurements Get V1',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.any()),
  getV1Parameters: oc
    .route({
      method: 'GET',
      path: '/v1/parameters',
      tags: ['v1'],
      summary: 'Parameters Getv1',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQParametersResultSchema),
  getV1Sources: oc
    .route({
      method: 'GET',
      path: '/v1/sources',
      tags: ['v1'],
      summary: 'Sources V1 Get',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        name: z.string().exactOptional(),
        order_by: SourcesV1OrderSchema.default('name').exactOptional(),
      }),
    )
    .output(OpenAQResultSchema),
  getV2Averages: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc')
          .meta({ description: 'Define sort order.' })
          .exactOptional(),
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
    .output(OpenAQResultSchema),
  getV2Cities: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQCitiesResultSchema),
  getV2Countries: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(200)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQCountriesResultSchema),
  getV2CountriesCountryId: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(200)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQCountriesResultSchema),
  getV2Latest: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV2LatestLocationId: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV2Locations: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV2LocationsTilesMobileGeneralizedTilesJson: oc
    .route({
      method: 'GET',
      path: '/v2/locations/tiles/mobile-generalized/tiles.json',
      tags: ['v2'],
      summary: 'Mobilegentilejson',
      successDescription: 'Return a tilejson',
    })
    .output(TileJSONSchema),
  getV2LocationsTilesMobileGeneralizedZXYPbf: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
      }),
    ),
  getV2LocationsTilesMobileTilesJson: oc
    .route({
      method: 'GET',
      path: '/v2/locations/tiles/mobile/tiles.json',
      tags: ['v2'],
      summary: 'Mobiletilejson',
      successDescription: 'Return a tilejson',
    })
    .output(TileJSONSchema),
  getV2LocationsTilesMobileZXYPbf: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
      }),
    ),
  getV2LocationsTilesTilesJson: oc
    .route({
      method: 'GET',
      path: '/v2/locations/tiles/tiles.json',
      tags: ['v2'],
      summary: 'Tilejson',
      successDescription: 'Return a tilejson',
    })
    .output(TileJSONSchema),
  getV2LocationsTilesViewer: oc.route({
    method: 'GET',
    path: '/v2/locations/tiles/viewer',
    tags: ['v2'],
    summary: 'Demo',
    successDescription: 'Successful Response',
  }),
  getV2LocationsTilesZXYPbf: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        isAnalysis: z.stringbool().exactOptional(),
      }),
    ),
  getV2LocationsLocationId: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV2Manufacturers: oc
    .route({
      method: 'GET',
      path: '/v2/manufacturers',
      tags: ['v2'],
      summary: 'Mfr Get',
      successDescription: 'Successful Response',
    })
    .output(OpenAQResultSchema),
  getV2Measurements: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('desc').exactOptional(),
        has_geo: z.stringbool().exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.any()),
  getV2Models: oc
    .route({
      method: 'GET',
      path: '/v2/models',
      tags: ['v2'],
      summary: 'Model Get',
      successDescription: 'Successful Response',
    })
    .output(OpenAQResultSchema),
  getV2Parameters: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQParametersResultSchema),
  getV2Projects: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQProjectsResultSchema),
  getV2ProjectsProjectId: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .default(0)
          .exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        parameter_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQProjectsResultSchema),
  getV2Sources: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(100000),
          )
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().positive().max(6000),
          )
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(OpenAQResultSchema),
  getV2SourcesReadmeSlug: oc
    .route({
      method: 'GET',
      path: '/v2/sources/readme/{slug}',
      tags: ['v2'],
      summary: 'Readme Get',
      successDescription: 'Successful Response',
    })
    .input(z.object({ slug: z.string() }))
    .output(z.any()),
  getV2Summary: oc
    .route({
      method: 'GET',
      path: '/v2/summary',
      tags: ['v2'],
      summary: 'Summary Get',
      successDescription: 'Successful Response',
    })
    .output(OpenAQResultSchema),
}
