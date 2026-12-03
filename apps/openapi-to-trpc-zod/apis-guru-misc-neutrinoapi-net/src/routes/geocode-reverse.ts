import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GeocodeReverseResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeReverseRouter = t.router({
  getGeocodeReverse: t.procedure
    .input(
      z.object({
        latitude: z.string(),
        longitude: z.string(),
        'language-code': z.string().default('en').exactOptional(),
        zoom: z.string().default('address').exactOptional(),
      }),
    )
    .output(GeocodeReverseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
