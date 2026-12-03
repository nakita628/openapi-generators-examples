import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReverseGeocodeSchema } from '../components'

const t = initTRPC.create()

export const usReverseGeocodeLookupsRouter = t.router({
  postUsReverseGeocodeLookups: t.procedure
    .input(
      v.object({
        size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 5),
          v.metadata({ examples: [5] }),
        ),
        latitude: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(-90),
              v.maxValue(90),
            ),
          ),
          v.description(
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          ),
        ),
        longitude: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(-180),
              v.maxValue(180),
            ),
          ),
          v.description(
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
          ),
        ),
      }),
    )
    .output(ReverseGeocodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
