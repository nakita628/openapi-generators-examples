import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        api_key: ApiKeyParamSchema.exactOptional(),
        query: z.string().exactOptional(),
        context: ContextSchema.exactOptional(),
        limit: LimitParamSchema.exactOptional(),
        postcode_outward: PostcodeOutwardParamSchema.exactOptional(),
        postcode: PostcodeParamSchema.exactOptional(),
        postcode_area: PostcodeAreaParamSchema.exactOptional(),
        postcode_sector: PostcodeSectorParamSchema.exactOptional(),
        post_town: PostTownParamSchema.exactOptional(),
        uprn: UPRNParamSchema.exactOptional(),
        country: CountryParamSchema.exactOptional(),
        postcode_type: PostcodeTypeParamSchema.exactOptional(),
        su_organisation_indicator: SmallUserParamSchema.exactOptional(),
        box: BoxParamSchema.exactOptional(),
        bias_postcode_outward: BiasPostcodeOutwardParamSchema.exactOptional(),
        bias_postcode: BiasPostcodeParamSchema.exactOptional(),
        bias_postcode_area: BiasPostcodeAreaParamSchema.exactOptional(),
        bias_postcode_sector: BiasPostcodeSectorParamSchema.exactOptional(),
        bias_post_town: BiasPosttownParamSchema.exactOptional(),
        bias_thoroughfare: BiasThoroughfareParamSchema.exactOptional(),
        bias_country: BiasCountryParamSchema.exactOptional(),
        bias_lonlat: BiasLonLatParamSchema.exactOptional(),
        bias_ip: BiasIpParamSchema.exactOptional(),
      }),
    )
    .output(AutocompleteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutocompleteAddressesAddressGbr: t.procedure
    .input(z.object({ address: z.string(), api_key: ApiKeyParamSchema.exactOptional() }))
    .output(GbrResolveAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutocompleteAddressesAddressUsa: t.procedure
    .input(z.object({ address: z.string(), api_key: ApiKeyParamSchema.exactOptional() }))
    .output(UsaResolveAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
