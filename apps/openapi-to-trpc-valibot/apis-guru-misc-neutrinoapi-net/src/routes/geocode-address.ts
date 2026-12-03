import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GeocodeAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeAddressRouter = t.router({
  getGeocodeAddress: t.procedure
    .input(
      v.object({
        address: v.optional(v.string()),
        'house-number': v.optional(v.string()),
        street: v.optional(v.string()),
        city: v.optional(v.string()),
        county: v.optional(v.string()),
        state: v.optional(v.string()),
        'postal-code': v.optional(v.string()),
        'country-code': v.optional(v.string()),
        'language-code': v.optional(v.string(), 'en'),
        'fuzzy-search': v.optional(v.boolean(), false),
      }),
    )
    .output(GeocodeAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
