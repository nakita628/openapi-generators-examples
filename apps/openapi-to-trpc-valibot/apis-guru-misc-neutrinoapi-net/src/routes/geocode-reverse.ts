import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GeocodeReverseResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeReverseRouter = t.router({
  getGeocodeReverse: t.procedure
    .input(
      v.object({
        latitude: v.string(),
        longitude: v.string(),
        'language-code': v.optional(v.string(), 'en'),
        zoom: v.optional(v.string(), 'address'),
      }),
    )
    .output(GeocodeReverseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
