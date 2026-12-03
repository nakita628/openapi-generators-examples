import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TimeMachineTimeMachineSchema, UnitsSchema } from '../components'

const t = initTRPC.create()

export const timeMachineRouter = t.router({
  getTimeMachine: t.procedure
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
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description:
              'The UTC day of the data in the past. Specify in `YYYY-MM-DD` format, e.g. `2021-08-24`.\n',
          }),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timezone to be used for the date fields. If not specified, local timezone of the location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
            }),
          ),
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
    .output(Schema.toStandardSchemaV1(TimeMachineTimeMachineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
