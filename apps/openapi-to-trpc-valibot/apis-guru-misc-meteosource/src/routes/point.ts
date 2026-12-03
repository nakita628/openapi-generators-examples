import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LanguageSchema, PointPointDataSchema, UnitsSchema } from '../components'

const t = initTRPC.create()

export const pointRouter = t.router({
  getPoint: t.procedure
    .input(
      v.object({
        place_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
            ),
          ),
        ),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
          ),
        ),
        sections: v.pipe(
          v.optional(v.string(), 'current,hourly'),
          v.description(
            'Sections to be included in the response. You can specify more section by separating the values with a comma. The available values are:\n\n* ``current``: Current weather situation\n* ``daily``: Forecasts for each whole day, without the daily parts\n* ``daily-parts``: Forecasts for each whole day, morning, afternoon and evening\n    * Important: forecast for the morning, afternoon and evening is available only for the first\n      7 days in the forecast\n* ``hourly``: Forecasts with hourly resolution\n* ``minutely``: Precipitation forecast with 1 minute resolution\n* ``alerts``: The weather alerts\n* ``all``: All sections\n',
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
            ),
          ),
        ),
        language: v.pipe(
          v.optional(LanguageSchema, 'en'),
          v.description(
            'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
          ),
        ),
        units: v.pipe(
          v.optional(UnitsSchema, 'auto'),
          v.description(
            'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    )
    .output(PointPointDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
