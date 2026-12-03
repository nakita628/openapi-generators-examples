import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AirQualityPointDataSchema } from '../components'

const t = initTRPC.create()

export const airQualityRouter = t.router({
  getAirQuality: t.procedure
    .input(
      v.partial(
        v.object({
          place_id: v.pipe(
            v.string(),
            v.description(
              'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
            ),
          ),
          lat: v.pipe(
            v.string(),
            v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
          ),
          lon: v.pipe(
            v.string(),
            v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
          ),
          timezone: v.pipe(
            v.string(),
            v.description(
              'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
            ),
          ),
          key: v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        }),
      ),
    )
    .output(AirQualityPointDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
