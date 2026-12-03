import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AirQualityPointDataSchema } from '../components'

const t = initTRPC.create()

export const airQualityRouter = t.router({
  getAirQuality: t.procedure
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
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AirQualityPointDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
