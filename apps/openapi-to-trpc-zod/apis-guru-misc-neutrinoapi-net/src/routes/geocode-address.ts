import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GeocodeAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeAddressRouter = t.router({
  getGeocodeAddress: t.procedure
    .input(
      z.object({
        address: z.string().exactOptional(),
        'house-number': z.string().exactOptional(),
        street: z.string().exactOptional(),
        city: z.string().exactOptional(),
        county: z.string().exactOptional(),
        state: z.string().exactOptional(),
        'postal-code': z.string().exactOptional(),
        'country-code': z.string().exactOptional(),
        'language-code': z.string().default('en').exactOptional(),
        'fuzzy-search': z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GeocodeAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
