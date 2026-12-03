import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiKeyParamSchema,
  AutocompleteResponseSchema,
  BiasCountryParamSchema,
  BiasIpParamSchema,
  BiasLonLatParamSchema,
  BiasPostcodeAreaParamSchema,
  BiasPostcodeOutwardParamSchema,
  BiasPostcodeParamSchema,
  BiasPostcodeSectorParamSchema,
  BiasPosttownParamSchema,
  BiasThoroughfareParamSchema,
  BoxParamSchema,
  ContextSchema,
  CountryParamSchema,
  GbrResolveAddressResponseSchema,
  LimitParamSchema,
  PostTownParamSchema,
  PostcodeAreaParamSchema,
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
  UPRNParamSchema,
  UsaResolveAddressResponseSchema,
} from '../components'

const t = initTRPC.create()

export const autocompleteRouter = t.router({
  getAutocompleteAddresses: t.procedure
    .input(
      v.partial(
        v.object({
          api_key: ApiKeyParamSchema,
          query: v.string(),
          context: ContextSchema,
          limit: LimitParamSchema,
          postcode_outward: PostcodeOutwardParamSchema,
          postcode: PostcodeParamSchema,
          postcode_area: PostcodeAreaParamSchema,
          postcode_sector: PostcodeSectorParamSchema,
          post_town: PostTownParamSchema,
          uprn: UPRNParamSchema,
          country: CountryParamSchema,
          postcode_type: PostcodeTypeParamSchema,
          su_organisation_indicator: SmallUserParamSchema,
          box: BoxParamSchema,
          bias_postcode_outward: BiasPostcodeOutwardParamSchema,
          bias_postcode: BiasPostcodeParamSchema,
          bias_postcode_area: BiasPostcodeAreaParamSchema,
          bias_postcode_sector: BiasPostcodeSectorParamSchema,
          bias_post_town: BiasPosttownParamSchema,
          bias_thoroughfare: BiasThoroughfareParamSchema,
          bias_country: BiasCountryParamSchema,
          bias_lonlat: BiasLonLatParamSchema,
          bias_ip: BiasIpParamSchema,
        }),
      ),
    )
    .output(AutocompleteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutocompleteAddressesAddressGbr: t.procedure
    .input(v.object({ address: v.string(), api_key: v.optional(ApiKeyParamSchema) }))
    .output(GbrResolveAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutocompleteAddressesAddressUsa: t.procedure
    .input(v.object({ address: v.string(), api_key: v.optional(ApiKeyParamSchema) }))
    .output(UsaResolveAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
