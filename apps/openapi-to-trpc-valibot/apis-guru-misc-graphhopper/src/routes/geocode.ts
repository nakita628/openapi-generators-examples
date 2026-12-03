import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GeocodingResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeRouter = t.router({
  getGeocode: t.procedure
    .input(
      v.object({
        q: v.optional(v.string()),
        locale: v.optional(v.string(), 'en'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        reverse: v.optional(v.boolean(), false),
        debug: v.optional(v.boolean(), false),
        point: v.optional(v.string()),
        provider: v.optional(v.string(), 'default'),
      }),
    )
    .output(GeocodingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
