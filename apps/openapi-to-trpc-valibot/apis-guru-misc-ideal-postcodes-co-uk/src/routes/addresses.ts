import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        api_key: ApiKeyParamSchema,
        query: v.optional(v.string()),
        limit: v.optional(LimitParamSchema),
        page: v.optional(PageParamSchema),
        filter: v.optional(FilterParamSchema),
        lon: v.optional(AddressLongitudeParamSchema),
        lat: v.optional(AddressLatitudeParamSchema),
        postcode_outward: v.optional(PostcodeOutwardParamSchema),
        postcode: v.optional(PostcodeParamSchema),
        postcode_area: v.optional(PostcodeAreaParamSchema),
        postcode_sector: v.optional(PostcodeSectorParamSchema),
        post_town: v.optional(PostTownParamSchema),
        uprn: v.optional(UPRNParamSchema),
        country: v.optional(CountryParamSchema),
        postcode_type: v.optional(PostcodeTypeParamSchema),
        su_organisation_indicator: v.optional(SmallUserParamSchema),
        box: v.optional(BoxParamSchema),
        bias_postcode_outward: v.optional(BiasPostcodeOutwardParamSchema),
        bias_postcode: v.optional(BiasPostcodeParamSchema),
        bias_postcode_area: v.optional(BiasPostcodeAreaParamSchema),
        bias_postcode_sector: v.optional(BiasPostcodeSectorParamSchema),
        bias_post_town: v.optional(BiasPosttownParamSchema),
        bias_thoroughfare: v.optional(BiasThoroughfareParamSchema),
        bias_country: v.optional(BiasCountryParamSchema),
        bias_lonlat: v.optional(BiasLonLatParamSchema),
      }),
    )
    .output(AddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
