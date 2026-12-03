import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_from: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('2000-01-01T00:00:00+00:00'))),
          date_to: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('2021-08-23T09:48:00+00:00'))),
          parameter_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parameter: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          unit: Schema.optionalKey(Schema.Array(Schema.String)),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))).annotate({
            description: 'Define sort order.',
          }),
          spatial: SpatialSchema,
          temporal: TemporalSchema,
          location: Schema.optionalKey(Schema.Array(Schema.String)),
          group: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Cities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))).annotate({
            description: 'Define sort order.',
          }),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          city: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            }),
          ),
          order_by: CitiesOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('city')),
          ).annotate({ description: 'Order by a field' }),
          entity: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQCitiesResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Countries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))).annotate({
            description: 'Define sort order.',
          }),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          order_by: CountriesOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('country')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQCountriesResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CountriesCountryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_id: Schema.String.check(
            Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
            Schema.makeFilter((input) => [...input].length === 2, {
              expected: 'a string of 2 characters',
            }),
          ),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(200)),
          ),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))).annotate({
            description: 'Define sort order.',
          }),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          order_by: CountriesOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('country')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQCountriesResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Latest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))).annotate({
            description: 'Sort Direction',
          }),
          has_geo: Schema.optionalKey(Schema.Boolean),
          parameter_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parameter: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          unit: Schema.optionalKey(Schema.Array(Schema.String)),
          coordinates: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
          ),
          radius: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          city: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            }),
          ),
          location_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          location: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String])),
          ),
          order_by: LocationsOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('lastUpdated')),
          ).annotate({ description: 'Order by a field' }),
          isMobile: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Location is mobile' }),
          ),
          isAnalysis: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Data is the product of a previous analysis/aggregation and not raw measurements',
            }),
          ),
          sourceName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Name of the data source' }),
          ),
          entity: Schema.optionalKey(
            EntityTypesSchema.annotate({ description: 'Source entity type.' }),
          ),
          sensorType: Schema.optionalKey(
            SensorTypesSchema.annotate({ description: 'Type of Sensor' }),
          ),
          modelName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Model Name of Sensor' }),
          ),
          manufacturerName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Manufacturer of Sensor' }),
          ),
          dumpRaw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LatestLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))).annotate({
            description: 'Sort Direction',
          }),
          has_geo: Schema.optionalKey(Schema.Boolean),
          parameter_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parameter: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          unit: Schema.optionalKey(Schema.Array(Schema.String)),
          coordinates: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
          ),
          radius: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          city: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            }),
          ),
          location: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String])),
          ),
          order_by: LocationsOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('lastUpdated')),
          ).annotate({ description: 'Order by a field' }),
          isMobile: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Location is mobile' }),
          ),
          isAnalysis: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Data is the product of a previous analysis/aggregation and not raw measurements',
            }),
          ),
          sourceName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Name of the data source' }),
          ),
          entity: Schema.optionalKey(
            EntityTypesSchema.annotate({ description: 'Source entity type.' }),
          ),
          sensorType: Schema.optionalKey(
            SensorTypesSchema.annotate({ description: 'Type of Sensor' }),
          ),
          modelName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Model Name of Sensor' }),
          ),
          manufacturerName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Manufacturer of Sensor' }),
          ),
          dumpRaw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Locations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))).annotate({
            description: 'Sort Direction',
          }),
          has_geo: Schema.optionalKey(Schema.Boolean),
          parameter_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parameter: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          unit: Schema.optionalKey(Schema.Array(Schema.String)),
          coordinates: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
          ),
          radius: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          city: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            }),
          ),
          location_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          location: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String])),
          ),
          order_by: LocationsOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('lastUpdated')),
          ).annotate({ description: 'Order by a field' }),
          isMobile: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Location is mobile' }),
          ),
          isAnalysis: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Data is the product of a previous analysis/aggregation and not raw measurements',
            }),
          ),
          sourceName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Name of the data source' }),
          ),
          entity: Schema.optionalKey(
            EntityTypesSchema.annotate({ description: 'Source entity type.' }),
          ),
          sensorType: Schema.optionalKey(
            SensorTypesSchema.annotate({ description: 'Type of Sensor' }),
          ),
          modelName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Model Name of Sensor' }),
          ),
          manufacturerName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Manufacturer of Sensor' }),
          ),
          dumpRaw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesMobileGeneralizedTilesJson: t.procedure
    .output(Schema.toStandardSchemaV1(TileJSONSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesMobileGeneralizedZXYPbf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          z: Schema.Number.check(Schema.isInt()),
          x: Schema.Number.check(Schema.isInt()),
          y: Schema.Number.check(Schema.isInt()),
          parameter: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
          ),
          location: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'limit data to location id',
            }),
          ),
          lastUpdatedFrom: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          lastUpdatedTo: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          isMobile: Schema.optionalKey(Schema.Boolean),
          project: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          isAnalysis: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesMobileTilesJson: t.procedure
    .output(Schema.toStandardSchemaV1(TileJSONSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesMobileZXYPbf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          z: Schema.Number.check(Schema.isInt()),
          x: Schema.Number.check(Schema.isInt()),
          y: Schema.Number.check(Schema.isInt()),
          dateFrom: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          dateTo: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]),
          parameter: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
          ),
          location: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'limit data to location id',
            }),
          ),
          lastUpdatedFrom: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          lastUpdatedTo: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          isMobile: Schema.optionalKey(Schema.Boolean),
          project: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          isAnalysis: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesTilesJson: t.procedure
    .output(Schema.toStandardSchemaV1(TileJSONSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsTilesViewer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2LocationsTilesZXYPbf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          z: Schema.Number.check(Schema.isInt()),
          x: Schema.Number.check(Schema.isInt()),
          y: Schema.Number.check(Schema.isInt()),
          parameter: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
          ),
          location: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'limit data to location id',
            }),
          ),
          lastUpdatedFrom: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          lastUpdatedTo: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ]),
          ),
          isMobile: Schema.optionalKey(Schema.Boolean),
          project: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          isAnalysis: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))).annotate({
            description: 'Sort Direction',
          }),
          has_geo: Schema.optionalKey(Schema.Boolean),
          parameter_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parameter: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          unit: Schema.optionalKey(Schema.Array(Schema.String)),
          coordinates: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
          ),
          radius: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          city: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            }),
          ),
          location: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String])),
          ),
          order_by: LocationsOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('lastUpdated')),
          ).annotate({ description: 'Order by a field' }),
          isMobile: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Location is mobile' }),
          ),
          isAnalysis: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Data is the product of a previous analysis/aggregation and not raw measurements',
            }),
          ),
          sourceName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Name of the data source' }),
          ),
          entity: Schema.optionalKey(
            EntityTypesSchema.annotate({ description: 'Source entity type.' }),
          ),
          sensorType: Schema.optionalKey(
            SensorTypesSchema.annotate({ description: 'Type of Sensor' }),
          ),
          modelName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Model Name of Sensor' }),
          ),
          manufacturerName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Manufacturer of Sensor' }),
          ),
          dumpRaw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Manufacturers: t.procedure
    .output(Schema.toStandardSchemaV1(OpenAQResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Measurements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          date_from: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('2000-01-01T00:00:00+00:00'))),
          date_to: Schema.Union([
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('2021-08-23T09:48:00+00:00'))),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))),
          has_geo: Schema.optionalKey(Schema.Boolean),
          parameter_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parameter: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          unit: Schema.optionalKey(Schema.Array(Schema.String)),
          coordinates: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)),
          ),
          radius: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          city: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
            }),
          ),
          location_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          location: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String])),
          ),
          order_by: MeasOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('datetime'))),
          isMobile: Schema.optionalKey(Schema.Boolean),
          isAnalysis: Schema.optionalKey(Schema.Boolean),
          project: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          entity: Schema.optionalKey(EntityTypesSchema),
          sensorType: Schema.optionalKey(SensorTypesSchema),
          value_from: Schema.optionalKey(Schema.Number),
          value_to: Schema.optionalKey(Schema.Number),
          include_fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Models: t.procedure.output(Schema.toStandardSchemaV1(OpenAQResultSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Parameters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))).annotate({
            description: 'Define sort order.',
          }),
          sourceName: Schema.optionalKey(Schema.Array(Schema.String)),
          sourceId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          sourceSlug: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.Union([Schema.String, Schema.String, Schema.String]).pipe(
            Schema.withDecodingDefault(Effect.succeed('id')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQParametersResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Projects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))).annotate({
            description: 'Define sort order.',
          }),
          parameter_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parameter: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          unit: Schema.optionalKey(Schema.Array(Schema.String)),
          project_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          project: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          order_by: ProjectsOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('lastUpdated')),
          ),
          isMobile: Schema.optionalKey(Schema.Boolean),
          isAnalysis: Schema.optionalKey(Schema.Boolean),
          entity: Schema.optionalKey(Schema.String),
          sensorType: Schema.optionalKey(Schema.String),
          sourceName: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQProjectsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.Number.check(Schema.isInt()),
          country_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
              Schema.makeFilter((input) => [...input].length === 2, {
                expected: 'a string of 2 characters',
              }),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
            }),
          ),
          country: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/[a-zA-Z][a-zA-Z]/),
                Schema.makeFilter((input) => [...input].length === 2, {
                  expected: 'a string of 2 characters',
                }),
              ),
            ).annotate({
              description:
                '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))).annotate({
            description: 'Define sort order.',
          }),
          parameter_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parameter: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          unit: Schema.optionalKey(Schema.Array(Schema.String)),
          project: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
                Schema.String,
              ]),
            ),
          ),
          order_by: ProjectsOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('lastUpdated')),
          ),
          isMobile: Schema.optionalKey(Schema.Boolean),
          isAnalysis: Schema.optionalKey(Schema.Boolean),
          entity: Schema.optionalKey(Schema.String),
          sensorType: Schema.optionalKey(Schema.String),
          sourceName: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQProjectsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Change the number of results returned.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(6000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Paginate through results.' }),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: SortSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))).annotate({
            description: 'Define sort order.',
          }),
          sourceName: Schema.optionalKey(Schema.Array(Schema.String)),
          sourceId: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          sourceSlug: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: SourcesOrderSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('sourceName')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OpenAQResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SourcesReadmeSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Summary: t.procedure.output(Schema.toStandardSchemaV1(OpenAQResultSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
