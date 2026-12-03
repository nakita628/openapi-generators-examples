import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ForecastResultSchema } from '../components'

const t = initTRPC.create()

export const forecastRouter = t.router({
  getForecast: t.procedure
    .input(
      v.object({
        lat: v.pipe(
          v.number(),
          v.description('latitude, from -90.00 to 90.00'),
          v.metadata({ examples: [78.67] }),
        ),
        lng: v.pipe(
          v.number(),
          v.description('longitude, from -180.00 to 180.00'),
          v.metadata({ examples: [115.67] }),
        ),
        alt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
            ),
            v.metadata({ examples: [1050] }),
          ),
        ),
        ozone: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
            ),
            v.metadata({ examples: [304.5] }),
          ),
        ),
        dt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'UTC datetime in ISO-8601 format, now by default. Use that parameter to get UV Index Forecast for any point in time.',
            ),
            v.metadata({ examples: ['2018-02-04T04:39:06.467Z'] }),
          ),
        ),
      }),
    )
    .output(v.array(ForecastResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
