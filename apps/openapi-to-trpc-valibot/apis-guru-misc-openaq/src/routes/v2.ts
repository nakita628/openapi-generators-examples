import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Averages: t.procedure
    .input(
      v.object({
        date_from: v.optional(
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
        date_to: v.optional(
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
        parameter_id: v.optional(v.pipe(v.number(), v.integer())),
        parameter: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        unit: v.optional(v.array(v.string())),
        project_id: v.optional(v.pipe(v.number(), v.integer())),
        project: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Define sort order.')),
        spatial: SpatialSchema,
        temporal: TemporalSchema,
        location: v.optional(v.array(v.string())),
        group: v.optional(v.boolean(), false),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Cities: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        order_by: v.pipe(v.optional(CitiesOrderSchema, 'city'), v.description('Order by a field')),
        entity: v.optional(v.string()),
      }),
    )
    .output(OpenAQCitiesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Countries: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 200),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        order_by: v.optional(CountriesOrderSchema, 'country'),
      }),
    )
    .output(OpenAQCountriesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CountriesCountryId: t.procedure
    .input(
      v.object({
        country_id: v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2)),
        limit: v.optional(v.pipe(v.number(), v.integer()), 200),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        country: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        order_by: v.optional(CountriesOrderSchema, 'country'),
      }),
    )
    .output(OpenAQCountriesResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Latest: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction')),
        has_geo: v.optional(v.boolean()),
        parameter_id: v.optional(v.pipe(v.number(), v.integer())),
        parameter: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        unit: v.optional(v.array(v.string())),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 1000),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location_id: v.optional(v.pipe(v.number(), v.integer())),
        location: v.optional(v.array(v.union([v.pipe(v.number(), v.integer()), v.string()]))),
        order_by: v.pipe(
          v.optional(LocationsOrderSchema, 'lastUpdated'),
          v.description('Order by a field'),
        ),
        isMobile: v.optional(v.pipe(v.boolean(), v.description('Location is mobile'))),
        isAnalysis: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Data is the product of a previous analysis/aggregation and not raw measurements',
            ),
          ),
        ),
        sourceName: v.optional(
          v.pipe(v.array(v.string()), v.description('Name of the data source')),
        ),
        entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
        sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
        modelName: v.optional(v.pipe(v.array(v.string()), v.description('Model Name of Sensor'))),
        manufacturerName: v.optional(
          v.pipe(v.array(v.string()), v.description('Manufacturer of Sensor')),
        ),
        dumpRaw: v.optional(v.boolean(), false),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LatestLocationId: t.procedure
    .input(
      v.object({
        location_id: v.pipe(v.number(), v.integer()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction')),
        has_geo: v.optional(v.boolean()),
        parameter_id: v.optional(v.pipe(v.number(), v.integer())),
        parameter: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        unit: v.optional(v.array(v.string())),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 1000),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location: v.optional(v.array(v.union([v.pipe(v.number(), v.integer()), v.string()]))),
        order_by: v.pipe(
          v.optional(LocationsOrderSchema, 'lastUpdated'),
          v.description('Order by a field'),
        ),
        isMobile: v.optional(v.pipe(v.boolean(), v.description('Location is mobile'))),
        isAnalysis: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Data is the product of a previous analysis/aggregation and not raw measurements',
            ),
          ),
        ),
        sourceName: v.optional(
          v.pipe(v.array(v.string()), v.description('Name of the data source')),
        ),
        entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
        sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
        modelName: v.optional(v.pipe(v.array(v.string()), v.description('Model Name of Sensor'))),
        manufacturerName: v.optional(
          v.pipe(v.array(v.string()), v.description('Manufacturer of Sensor')),
        ),
        dumpRaw: v.optional(v.boolean(), false),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Locations: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction')),
        has_geo: v.optional(v.boolean()),
        parameter_id: v.optional(v.pipe(v.number(), v.integer())),
        parameter: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        unit: v.optional(v.array(v.string())),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 1000),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location_id: v.optional(v.pipe(v.number(), v.integer())),
        location: v.optional(v.array(v.union([v.pipe(v.number(), v.integer()), v.string()]))),
        order_by: v.pipe(
          v.optional(LocationsOrderSchema, 'lastUpdated'),
          v.description('Order by a field'),
        ),
        isMobile: v.optional(v.pipe(v.boolean(), v.description('Location is mobile'))),
        isAnalysis: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Data is the product of a previous analysis/aggregation and not raw measurements',
            ),
          ),
        ),
        sourceName: v.optional(
          v.pipe(v.array(v.string()), v.description('Name of the data source')),
        ),
        entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
        sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
        modelName: v.optional(v.pipe(v.array(v.string()), v.description('Model Name of Sensor'))),
        manufacturerName: v.optional(
          v.pipe(v.array(v.string()), v.description('Manufacturer of Sensor')),
        ),
        dumpRaw: v.optional(v.boolean(), false),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesMobileGeneralizedTilesJson: t.procedure.output(TileJSONSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesMobileGeneralizedZXYPbf: t.procedure
    .input(
      v.object({
        z: v.pipe(v.number(), v.integer()),
        x: v.pipe(v.number(), v.integer()),
        y: v.pipe(v.number(), v.integer()),
        parameter: v.optional(v.union([v.pipe(v.number(), v.integer()), v.string()])),
        location: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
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
        isMobile: v.optional(v.boolean()),
        project: v.optional(v.pipe(v.number(), v.integer())),
        isAnalysis: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesMobileTilesJson: t.procedure.output(TileJSONSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesMobileZXYPbf: t.procedure
    .input(
      v.object({
        z: v.pipe(v.number(), v.integer()),
        x: v.pipe(v.number(), v.integer()),
        y: v.pipe(v.number(), v.integer()),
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
        parameter: v.optional(v.union([v.pipe(v.number(), v.integer()), v.string()])),
        location: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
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
        isMobile: v.optional(v.boolean()),
        project: v.optional(v.pipe(v.number(), v.integer())),
        isAnalysis: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesTilesJson: t.procedure.output(TileJSONSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesViewer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesZXYPbf: t.procedure
    .input(
      v.object({
        z: v.pipe(v.number(), v.integer()),
        x: v.pipe(v.number(), v.integer()),
        y: v.pipe(v.number(), v.integer()),
        parameter: v.optional(v.union([v.pipe(v.number(), v.integer()), v.string()])),
        location: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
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
        isMobile: v.optional(v.boolean()),
        project: v.optional(v.pipe(v.number(), v.integer())),
        isAnalysis: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationId: t.procedure
    .input(
      v.object({
        location_id: v.pipe(v.number(), v.integer()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'desc'), v.description('Sort Direction')),
        has_geo: v.optional(v.boolean()),
        parameter_id: v.optional(v.pipe(v.number(), v.integer())),
        parameter: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        unit: v.optional(v.array(v.string())),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 1000),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location: v.optional(v.array(v.union([v.pipe(v.number(), v.integer()), v.string()]))),
        order_by: v.pipe(
          v.optional(LocationsOrderSchema, 'lastUpdated'),
          v.description('Order by a field'),
        ),
        isMobile: v.optional(v.pipe(v.boolean(), v.description('Location is mobile'))),
        isAnalysis: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Data is the product of a previous analysis/aggregation and not raw measurements',
            ),
          ),
        ),
        sourceName: v.optional(
          v.pipe(v.array(v.string()), v.description('Name of the data source')),
        ),
        entity: v.optional(v.pipe(EntityTypesSchema, v.description('Source entity type.'))),
        sensorType: v.optional(v.pipe(SensorTypesSchema, v.description('Type of Sensor'))),
        modelName: v.optional(v.pipe(v.array(v.string()), v.description('Model Name of Sensor'))),
        manufacturerName: v.optional(
          v.pipe(v.array(v.string()), v.description('Manufacturer of Sensor')),
        ),
        dumpRaw: v.optional(v.boolean(), false),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Manufacturers: t.procedure.output(OpenAQResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Measurements: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        date_from: v.optional(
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
        date_to: v.optional(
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
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.optional(SortSchema, 'desc'),
        has_geo: v.optional(v.boolean()),
        parameter_id: v.optional(v.pipe(v.number(), v.integer())),
        parameter: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        unit: v.optional(v.array(v.string())),
        coordinates: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
        ),
        radius: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 1000),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            ),
          ),
        ),
        location_id: v.optional(v.pipe(v.number(), v.integer())),
        location: v.optional(v.array(v.union([v.pipe(v.number(), v.integer()), v.string()]))),
        order_by: v.optional(MeasOrderSchema, 'datetime'),
        isMobile: v.optional(v.boolean()),
        isAnalysis: v.optional(v.boolean()),
        project: v.optional(v.pipe(v.number(), v.integer())),
        entity: v.optional(EntityTypesSchema),
        sensorType: v.optional(SensorTypesSchema),
        value_from: v.optional(v.number()),
        value_to: v.optional(v.number()),
        include_fields: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Models: t.procedure.output(OpenAQResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Parameters: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        sourceName: v.optional(v.array(v.string())),
        sourceId: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        sourceSlug: v.optional(v.array(v.string())),
        order_by: v.optional(v.union([v.string(), v.string(), v.string()]), 'id'),
      }),
    )
    .output(OpenAQParametersResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Projects: t.procedure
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        parameter_id: v.optional(v.pipe(v.number(), v.integer())),
        parameter: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        unit: v.optional(v.array(v.string())),
        project_id: v.optional(v.pipe(v.number(), v.integer())),
        project: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        order_by: v.optional(ProjectsOrderSchema, 'lastUpdated'),
        isMobile: v.optional(v.boolean()),
        isAnalysis: v.optional(v.boolean()),
        entity: v.optional(v.string()),
        sensorType: v.optional(v.string()),
        sourceName: v.optional(v.array(v.string())),
      }),
    )
    .output(OpenAQProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.number(), v.integer()),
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
            v.array(v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z]/), v.codePoints(2))),
            v.description(
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        parameter_id: v.optional(v.pipe(v.number(), v.integer())),
        parameter: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        unit: v.optional(v.array(v.string())),
        project: v.optional(
          v.array(
            v.union([
              v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(2147483647)),
              v.string(),
            ]),
          ),
        ),
        order_by: v.optional(ProjectsOrderSchema, 'lastUpdated'),
        isMobile: v.optional(v.boolean()),
        isAnalysis: v.optional(v.boolean()),
        entity: v.optional(v.string()),
        sensorType: v.optional(v.string()),
        sourceName: v.optional(v.array(v.string())),
      }),
    )
    .output(OpenAQProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sources: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100000)), 100),
          v.description('Change the number of results returned.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(6000)), 1),
          v.description('Paginate through results.'),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)), 0),
        sort: v.pipe(v.optional(SortSchema, 'asc'), v.description('Define sort order.')),
        sourceName: v.optional(v.array(v.string())),
        sourceId: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        sourceSlug: v.optional(v.array(v.string())),
        order_by: v.optional(SourcesOrderSchema, 'sourceName'),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourcesReadmeSlug: t.procedure
    .input(v.object({ slug: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Summary: t.procedure.output(OpenAQResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
