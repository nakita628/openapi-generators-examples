import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Averages: t.procedure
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
        parameter_id: z.int().exactOptional(),
        parameter: z
          .array(z.union([z.int().positive().max(2147483647), z.string()]))
          .exactOptional(),
        unit: z.array(z.string()).exactOptional(),
        project_id: z.int().exactOptional(),
        project: z.array(z.union([z.int().positive().max(2147483647), z.string()])).exactOptional(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('desc')
          .meta({ description: 'Define sort order.' })
          .exactOptional(),
        spatial: SpatialSchema,
        temporal: TemporalSchema,
        location: z.array(z.string()).exactOptional(),
        group: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Cities: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .array(z.string())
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Countries: t.procedure
    .input(
      z.object({
        limit: z.int().default(200).exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CountriesCountryId: t.procedure
    .input(
      z.object({
        country_id: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z]/)
          .length(2),
        limit: z.int().default(200).exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        country: z
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Latest: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.boolean().exactOptional(),
        parameter_id: z.int().exactOptional(),
        parameter: z
          .array(z.union([z.int().positive().max(2147483647), z.string()]))
          .exactOptional(),
        unit: z.array(z.string()).exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z.int().positive().max(100000).default(1000).exactOptional(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .array(z.string())
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location_id: z.int().exactOptional(),
        location: z.array(z.union([z.int(), z.string()])).exactOptional(),
        order_by: LocationsOrderSchema.default('lastUpdated')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        isMobile: z.boolean().meta({ description: 'Location is mobile' }).exactOptional(),
        isAnalysis: z
          .boolean()
          .meta({
            description:
              'Data is the product of a previous analysis/aggregation and not raw measurements',
          })
          .exactOptional(),
        sourceName: z
          .array(z.string())
          .meta({ description: 'Name of the data source' })
          .exactOptional(),
        entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
        sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
        modelName: z
          .array(z.string())
          .meta({ description: 'Model Name of Sensor' })
          .exactOptional(),
        manufacturerName: z
          .array(z.string())
          .meta({ description: 'Manufacturer of Sensor' })
          .exactOptional(),
        dumpRaw: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LatestLocationId: t.procedure
    .input(
      z.object({
        location_id: z.int(),
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.boolean().exactOptional(),
        parameter_id: z.int().exactOptional(),
        parameter: z
          .array(z.union([z.int().positive().max(2147483647), z.string()]))
          .exactOptional(),
        unit: z.array(z.string()).exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z.int().positive().max(100000).default(1000).exactOptional(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .array(z.string())
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location: z.array(z.union([z.int(), z.string()])).exactOptional(),
        order_by: LocationsOrderSchema.default('lastUpdated')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        isMobile: z.boolean().meta({ description: 'Location is mobile' }).exactOptional(),
        isAnalysis: z
          .boolean()
          .meta({
            description:
              'Data is the product of a previous analysis/aggregation and not raw measurements',
          })
          .exactOptional(),
        sourceName: z
          .array(z.string())
          .meta({ description: 'Name of the data source' })
          .exactOptional(),
        entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
        sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
        modelName: z
          .array(z.string())
          .meta({ description: 'Model Name of Sensor' })
          .exactOptional(),
        manufacturerName: z
          .array(z.string())
          .meta({ description: 'Manufacturer of Sensor' })
          .exactOptional(),
        dumpRaw: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Locations: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.boolean().exactOptional(),
        parameter_id: z.int().exactOptional(),
        parameter: z
          .array(z.union([z.int().positive().max(2147483647), z.string()]))
          .exactOptional(),
        unit: z.array(z.string()).exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z.int().positive().max(100000).default(1000).exactOptional(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .array(z.string())
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location_id: z.int().exactOptional(),
        location: z.array(z.union([z.int(), z.string()])).exactOptional(),
        order_by: LocationsOrderSchema.default('lastUpdated')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        isMobile: z.boolean().meta({ description: 'Location is mobile' }).exactOptional(),
        isAnalysis: z
          .boolean()
          .meta({
            description:
              'Data is the product of a previous analysis/aggregation and not raw measurements',
          })
          .exactOptional(),
        sourceName: z
          .array(z.string())
          .meta({ description: 'Name of the data source' })
          .exactOptional(),
        entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
        sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
        modelName: z
          .array(z.string())
          .meta({ description: 'Model Name of Sensor' })
          .exactOptional(),
        manufacturerName: z
          .array(z.string())
          .meta({ description: 'Manufacturer of Sensor' })
          .exactOptional(),
        dumpRaw: z.boolean().default(false).exactOptional(),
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
      z.object({
        z: z.int(),
        x: z.int(),
        y: z.int(),
        parameter: z.union([z.int(), z.string()]).exactOptional(),
        location: z
          .array(z.int())
          .meta({ description: 'limit data to location id' })
          .exactOptional(),
        lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        isMobile: z.boolean().exactOptional(),
        project: z.int().exactOptional(),
        isAnalysis: z.boolean().exactOptional(),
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
      z.object({
        z: z.int(),
        x: z.int(),
        y: z.int(),
        dateFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        dateTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
        parameter: z.union([z.int(), z.string()]).exactOptional(),
        location: z
          .array(z.int())
          .meta({ description: 'limit data to location id' })
          .exactOptional(),
        lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        isMobile: z.boolean().exactOptional(),
        project: z.int().exactOptional(),
        isAnalysis: z.boolean().exactOptional(),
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
      z.object({
        z: z.int(),
        x: z.int(),
        y: z.int(),
        parameter: z.union([z.int(), z.string()]).exactOptional(),
        location: z
          .array(z.int())
          .meta({ description: 'limit data to location id' })
          .exactOptional(),
        lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
        isMobile: z.boolean().exactOptional(),
        project: z.int().exactOptional(),
        isAnalysis: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationId: t.procedure
    .input(
      z.object({
        location_id: z.int(),
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
        has_geo: z.boolean().exactOptional(),
        parameter_id: z.int().exactOptional(),
        parameter: z
          .array(z.union([z.int().positive().max(2147483647), z.string()]))
          .exactOptional(),
        unit: z.array(z.string()).exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z.int().positive().max(100000).default(1000).exactOptional(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .array(z.string())
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location: z.array(z.union([z.int(), z.string()])).exactOptional(),
        order_by: LocationsOrderSchema.default('lastUpdated')
          .meta({ description: 'Order by a field' })
          .exactOptional(),
        isMobile: z.boolean().meta({ description: 'Location is mobile' }).exactOptional(),
        isAnalysis: z
          .boolean()
          .meta({
            description:
              'Data is the product of a previous analysis/aggregation and not raw measurements',
          })
          .exactOptional(),
        sourceName: z
          .array(z.string())
          .meta({ description: 'Name of the data source' })
          .exactOptional(),
        entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
        sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
        modelName: z
          .array(z.string())
          .meta({ description: 'Model Name of Sensor' })
          .exactOptional(),
        manufacturerName: z
          .array(z.string())
          .meta({ description: 'Manufacturer of Sensor' })
          .exactOptional(),
        dumpRaw: z.boolean().default(false).exactOptional(),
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
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('desc').exactOptional(),
        has_geo: z.boolean().exactOptional(),
        parameter_id: z.int().exactOptional(),
        parameter: z
          .array(z.union([z.int().positive().max(2147483647), z.string()]))
          .exactOptional(),
        unit: z.array(z.string()).exactOptional(),
        coordinates: z
          .string()
          .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
          .exactOptional(),
        radius: z.int().positive().max(100000).default(1000).exactOptional(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        city: z
          .array(z.string())
          .meta({
            description:
              '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
          })
          .exactOptional(),
        location_id: z.int().exactOptional(),
        location: z.array(z.union([z.int(), z.string()])).exactOptional(),
        order_by: MeasOrderSchema.default('datetime').exactOptional(),
        isMobile: z.boolean().exactOptional(),
        isAnalysis: z.boolean().exactOptional(),
        project: z.int().exactOptional(),
        entity: EntityTypesSchema.exactOptional(),
        sensorType: SensorTypesSchema.exactOptional(),
        value_from: z.number().exactOptional(),
        value_to: z.number().exactOptional(),
        include_fields: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Models: t.procedure.output(OpenAQResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Parameters: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        sourceName: z.array(z.string()).exactOptional(),
        sourceId: z.array(z.int()).exactOptional(),
        sourceSlug: z.array(z.string()).exactOptional(),
        order_by: z.union([z.string(), z.string(), z.string()]).default('id').exactOptional(),
      }),
    )
    .output(OpenAQParametersResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Projects: t.procedure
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        parameter_id: z.int().exactOptional(),
        parameter: z
          .array(z.union([z.int().positive().max(2147483647), z.string()]))
          .exactOptional(),
        unit: z.array(z.string()).exactOptional(),
        project_id: z.int().exactOptional(),
        project: z.array(z.union([z.int().positive().max(2147483647), z.string()])).exactOptional(),
        order_by: ProjectsOrderSchema.default('lastUpdated').exactOptional(),
        isMobile: z.boolean().exactOptional(),
        isAnalysis: z.boolean().exactOptional(),
        entity: z.string().exactOptional(),
        sensorType: z.string().exactOptional(),
        sourceName: z.array(z.string()).exactOptional(),
      }),
    )
    .output(OpenAQProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z.int(),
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
          .array(
            z
              .string()
              .regex(/[a-zA-Z][a-zA-Z]/)
              .length(2),
          )
          .meta({
            description:
              '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
          })
          .exactOptional(),
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        parameter_id: z.int().exactOptional(),
        parameter: z
          .array(z.union([z.int().positive().max(2147483647), z.string()]))
          .exactOptional(),
        unit: z.array(z.string()).exactOptional(),
        project: z.array(z.union([z.int().positive().max(2147483647), z.string()])).exactOptional(),
        order_by: ProjectsOrderSchema.default('lastUpdated').exactOptional(),
        isMobile: z.boolean().exactOptional(),
        isAnalysis: z.boolean().exactOptional(),
        entity: z.string().exactOptional(),
        sensorType: z.string().exactOptional(),
        sourceName: z.array(z.string()).exactOptional(),
      }),
    )
    .output(OpenAQProjectsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sources: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .positive()
          .max(100000)
          .default(100)
          .meta({ description: 'Change the number of results returned.' })
          .exactOptional(),
        page: z
          .int()
          .positive()
          .max(6000)
          .default(1)
          .meta({ description: 'Paginate through results.' })
          .exactOptional(),
        offset: z.int().min(0).max(10000).default(0).exactOptional(),
        sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
        sourceName: z.array(z.string()).exactOptional(),
        sourceId: z.array(z.int()).exactOptional(),
        sourceSlug: z.array(z.string()).exactOptional(),
        order_by: SourcesOrderSchema.default('sourceName').exactOptional(),
      }),
    )
    .output(OpenAQResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourcesReadmeSlug: t.procedure
    .input(z.object({ slug: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Summary: t.procedure.output(OpenAQResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
