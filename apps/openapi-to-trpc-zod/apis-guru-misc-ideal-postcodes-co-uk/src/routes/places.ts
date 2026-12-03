import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        api_key: ApiKeyParamSchema,
        query: z.string().exactOptional(),
        country_iso: CountryIsoParamSchema.exactOptional(),
        bias_country_iso: BiasCountryIsoParamSchema.exactOptional(),
        bias_lonlat: BiasLonLatParamSchema.exactOptional(),
        bias_ip: BiasIpParamSchema.exactOptional(),
      }),
    )
    .output(PlaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesPlace: t.procedure
    .input(z.object({ place: z.string(), api_key: ApiKeyParamSchema.exactOptional() }))
    .output(ResolvePlaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
