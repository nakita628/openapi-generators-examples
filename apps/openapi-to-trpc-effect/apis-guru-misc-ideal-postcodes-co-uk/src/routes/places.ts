import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: ApiKeyParamSchema,
          query: Schema.optionalKey(Schema.String),
          country_iso: Schema.optionalKey(CountryIsoParamSchema),
          bias_country_iso: Schema.optionalKey(BiasCountryIsoParamSchema),
          bias_lonlat: Schema.optionalKey(BiasLonLatParamSchema),
          bias_ip: Schema.optionalKey(BiasIpParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlacesPlace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ place: Schema.String, api_key: Schema.optionalKey(ApiKeyParamSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResolvePlaceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
