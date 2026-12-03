import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReverseGeocodeSchema } from '../components'

const t = initTRPC.create()

export const usReverseGeocodeLookupsRouter = t.router({
  postUsReverseGeocodeLookups: t.procedure
    .input(
      z.object({
        size: z
          .int()
          .min(1)
          .max(50)
          .default(5)
          .meta({ examples: [5] })
          .exactOptional(),
        latitude: z
          .float32()
          .min(-90)
          .max(90)
          .nullable()
          .meta({
            description:
              'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          }),
        longitude: z
          .float32()
          .min(-180)
          .max(180)
          .nullable()
          .meta({
            description:
              'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
          }),
      }),
    )
    .output(ReverseGeocodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
