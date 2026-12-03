import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(ApiKeyParamSchema),
          query: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(ContextSchema),
          limit: Schema.optionalKey(LimitParamSchema),
          postcode_outward: Schema.optionalKey(PostcodeOutwardParamSchema),
          postcode: Schema.optionalKey(PostcodeParamSchema),
          postcode_area: Schema.optionalKey(PostcodeAreaParamSchema),
          postcode_sector: Schema.optionalKey(PostcodeSectorParamSchema),
          post_town: Schema.optionalKey(PostTownParamSchema),
          uprn: Schema.optionalKey(UPRNParamSchema),
          country: Schema.optionalKey(CountryParamSchema),
          postcode_type: Schema.optionalKey(PostcodeTypeParamSchema),
          su_organisation_indicator: Schema.optionalKey(SmallUserParamSchema),
          box: Schema.optionalKey(BoxParamSchema),
          bias_postcode_outward: Schema.optionalKey(BiasPostcodeOutwardParamSchema),
          bias_postcode: Schema.optionalKey(BiasPostcodeParamSchema),
          bias_postcode_area: Schema.optionalKey(BiasPostcodeAreaParamSchema),
          bias_postcode_sector: Schema.optionalKey(BiasPostcodeSectorParamSchema),
          bias_post_town: Schema.optionalKey(BiasPosttownParamSchema),
          bias_thoroughfare: Schema.optionalKey(BiasThoroughfareParamSchema),
          bias_country: Schema.optionalKey(BiasCountryParamSchema),
          bias_lonlat: Schema.optionalKey(BiasLonLatParamSchema),
          bias_ip: Schema.optionalKey(BiasIpParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutocompleteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutocompleteAddressesAddressGbr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String, api_key: Schema.optionalKey(ApiKeyParamSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GbrResolveAddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutocompleteAddressesAddressUsa: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ address: Schema.String, api_key: Schema.optionalKey(ApiKeyParamSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsaResolveAddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
