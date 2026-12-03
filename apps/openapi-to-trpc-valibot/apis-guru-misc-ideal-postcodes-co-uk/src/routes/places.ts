import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiKeyParamSchema,
  BiasCountryIsoParamSchema,
  BiasIpParamSchema,
  BiasLonLatParamSchema,
  CountryIsoParamSchema,
  PlaceResponseSchema,
  ResolvePlaceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const placesRouter = t.router({
  getPlaces: t.procedure
    .input(
      v.object({
        api_key: ApiKeyParamSchema,
        query: v.optional(v.string()),
        country_iso: v.optional(CountryIsoParamSchema),
        bias_country_iso: v.optional(BiasCountryIsoParamSchema),
        bias_lonlat: v.optional(BiasLonLatParamSchema),
        bias_ip: v.optional(BiasIpParamSchema),
      }),
    )
    .output(PlaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesPlace: t.procedure
    .input(v.object({ place: v.string(), api_key: v.optional(ApiKeyParamSchema) }))
    .output(ResolvePlaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
