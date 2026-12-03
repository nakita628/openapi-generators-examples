import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { LanguageSchema, PointPointDataSchema, UnitsSchema } from '../components'

const t = initTRPC.create()

export const pointRouter = t.router({
  getPoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          place_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
            }),
          ),
          lat: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4',
            }),
          ),
          lon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4',
            }),
          ),
          sections: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('current,hourly')),
          ).annotate({
            description:
              'Sections to be included in the response. You can specify more section by separating the values with a comma. The available values are:\n\n* ``current``: Current weather situation\n* ``daily``: Forecasts for each whole day, without the daily parts\n* ``daily-parts``: Forecasts for each whole day, morning, afternoon and evening\n    * Important: forecast for the morning, afternoon and evening is available only for the first\n      7 days in the forecast\n* ``hourly``: Forecasts with hourly resolution\n* ``minutely``: Precipitation forecast with 1 minute resolution\n* ``alerts``: The weather alerts\n* ``all``: All sections\n',
          }),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
            }),
          ),
          language: LanguageSchema.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
            description:
              'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
          }),
          units: UnitsSchema.pipe(Schema.withDecodingDefault(Effect.succeed('auto'))).annotate({
            description:
              'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
          }),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PointPointDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
