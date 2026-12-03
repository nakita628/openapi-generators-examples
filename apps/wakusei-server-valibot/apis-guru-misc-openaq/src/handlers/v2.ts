import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      date_from: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          '2000-01-01T00:00:00+00:00',
        ),
      ),
      date_to: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          '2021-08-23T09:48:00+00:00',
        ),
      ),
      parameter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parameter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      unit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'desc'), v.description('Define sort order.'))),
      spatial: SpatialSchema,
      temporal: TemporalSchema,
      location: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      group: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.'))),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      city: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          ),
        ),
      ),
      order_by: v.optional(
        v.pipe(v.optional(CitiesOrderSchema, 'city'), v.description('Order by a field')),
      ),
      entity: v.optional(v.string()),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.'))),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      order_by: v.optional(v.optional(CountriesOrderSchema, 'country')),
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
    v.object({
      country_id: v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.'))),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      order_by: v.optional(v.optional(CountriesOrderSchema, 'country')),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction'))),
      has_geo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parameter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parameter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      unit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      coordinates: v.optional(
        v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
      ),
      radius: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      city: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          ),
        ),
      ),
      location_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      order_by: v.optional(
        v.pipe(v.optional(LocationsOrderSchema, 'lastUpdated'), v.description('Order by a field')),
      ),
      isMobile: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Location is mobile'),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Data is the product of a previous analysis/aggregation and not raw measurements',
          ),
        ),
      ),
      sourceName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Name of the data source'),
        ),
      ),
      entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
      sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
      modelName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Model Name of Sensor'),
        ),
      ),
      manufacturerName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Manufacturer of Sensor'),
        ),
      ),
      dumpRaw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      location_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction'))),
      has_geo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parameter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parameter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      unit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      coordinates: v.optional(
        v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
      ),
      radius: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      city: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          ),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      order_by: v.optional(
        v.pipe(v.optional(LocationsOrderSchema, 'lastUpdated'), v.description('Order by a field')),
      ),
      isMobile: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Location is mobile'),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Data is the product of a previous analysis/aggregation and not raw measurements',
          ),
        ),
      ),
      sourceName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Name of the data source'),
        ),
      ),
      entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
      sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
      modelName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Model Name of Sensor'),
        ),
      ),
      manufacturerName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Manufacturer of Sensor'),
        ),
      ),
      dumpRaw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction'))),
      has_geo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parameter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parameter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      unit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      coordinates: v.optional(
        v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
      ),
      radius: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      city: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          ),
        ),
      ),
      location_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      order_by: v.optional(
        v.pipe(v.optional(LocationsOrderSchema, 'lastUpdated'), v.description('Order by a field')),
      ),
      isMobile: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Location is mobile'),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Data is the product of a previous analysis/aggregation and not raw measurements',
          ),
        ),
      ),
      sourceName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Name of the data source'),
        ),
      ),
      entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
      sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
      modelName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Model Name of Sensor'),
        ),
      ),
      manufacturerName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Manufacturer of Sensor'),
        ),
      ),
      dumpRaw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      z: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parameter: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.string(),
        ]),
      ),
      location: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description('limit data to location id'),
        ),
      ),
      lastUpdatedFrom: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      lastUpdatedTo: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      isMobile: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      z: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      dateFrom: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ]),
      dateTo: v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ]),
      parameter: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.string(),
        ]),
      ),
      location: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description('limit data to location id'),
        ),
      ),
      lastUpdatedFrom: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      lastUpdatedTo: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      isMobile: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      z: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      parameter: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.string(),
        ]),
      ),
      location: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description('limit data to location id'),
        ),
      ),
      lastUpdatedFrom: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      lastUpdatedTo: v.optional(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      isMobile: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      location_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction'))),
      has_geo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parameter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parameter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      unit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      coordinates: v.optional(
        v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
      ),
      radius: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      city: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          ),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      order_by: v.optional(
        v.pipe(v.optional(LocationsOrderSchema, 'lastUpdated'), v.description('Order by a field')),
      ),
      isMobile: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Location is mobile'),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Data is the product of a previous analysis/aggregation and not raw measurements',
          ),
        ),
      ),
      sourceName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Name of the data source'),
        ),
      ),
      entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
      sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
      modelName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Model Name of Sensor'),
        ),
      ),
      manufacturerName: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Manufacturer of Sensor'),
        ),
      ),
      dumpRaw: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      format: v.optional(v.string()),
      date_from: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          '2000-01-01T00:00:00+00:00',
        ),
      ),
      date_to: v.optional(
        v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          '2021-08-23T09:48:00+00:00',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.optional(SortSchema, 'desc')),
      has_geo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parameter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parameter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      unit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      coordinates: v.optional(
        v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
      ),
      radius: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      city: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          ),
        ),
      ),
      location_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      order_by: v.optional(v.optional(MeasOrderSchema, 'datetime')),
      isMobile: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      entity: v.optional(EntityTypesSchema),
      sensorType: v.optional(SensorTypesSchema),
      value_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      value_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      include_fields: v.optional(v.string()),
    }),
  )
  .output(v.any())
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.'))),
      sourceName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sourceId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      sourceSlug: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      order_by: v.optional(v.optional(v.union([v.string(), v.string(), v.string()]), 'id')),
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
    v.object({
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.'))),
      parameter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parameter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      unit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      project_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      order_by: v.optional(v.optional(ProjectsOrderSchema, 'lastUpdated')),
      isMobile: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      entity: v.optional(v.string()),
      sensorType: v.optional(v.string()),
      sourceName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      country_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
          ),
        ),
      ),
      country: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
          ),
          v.description(
            '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.'))),
      parameter_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      parameter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      unit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(2147483647),
              ),
              v.string(),
            ]),
          ),
        ),
      ),
      order_by: v.optional(v.optional(ProjectsOrderSchema, 'lastUpdated')),
      isMobile: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      isAnalysis: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      entity: v.optional(v.string()),
      sensorType: v.optional(v.string()),
      sourceName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100000),
            ),
            '100',
          ),
          v.description('Change the number of results returned.'),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 6000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(6000),
            ),
            '1',
          ),
          v.description('Paginate through results.'),
          v.metadata({ default: 1 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.'))),
      sourceName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sourceId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      sourceSlug: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      order_by: v.optional(v.optional(SourcesOrderSchema, 'sourceName')),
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
  .input(v.object({ slug: v.string() }))
  .output(v.any())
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
