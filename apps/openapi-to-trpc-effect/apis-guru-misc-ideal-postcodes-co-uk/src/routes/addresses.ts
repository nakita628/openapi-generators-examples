import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddressLatitudeParamSchema,
  AddressLongitudeParamSchema,
  AddressResponseSchema,
  ApiKeyParamSchema,
  BiasCountryParamSchema,
  BiasLonLatParamSchema,
  BiasPostcodeAreaParamSchema,
  BiasPostcodeOutwardParamSchema,
  BiasPostcodeParamSchema,
  BiasPostcodeSectorParamSchema,
  BiasPosttownParamSchema,
  BiasThoroughfareParamSchema,
  BoxParamSchema,
  CountryParamSchema,
  FilterParamSchema,
  LimitParamSchema,
  PageParamSchema,
  PostTownParamSchema,
  PostcodeAreaParamSchema,
  PostcodeOutwardParamSchema,
  PostcodeParamSchema,
  PostcodeSectorParamSchema,
  PostcodeTypeParamSchema,
  SmallUserParamSchema,
  UPRNParamSchema,
} from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: ApiKeyParamSchema,
          query: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(LimitParamSchema),
          page: Schema.optionalKey(PageParamSchema),
          filter: Schema.optionalKey(FilterParamSchema),
          lon: Schema.optionalKey(AddressLongitudeParamSchema),
          lat: Schema.optionalKey(AddressLatitudeParamSchema),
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
