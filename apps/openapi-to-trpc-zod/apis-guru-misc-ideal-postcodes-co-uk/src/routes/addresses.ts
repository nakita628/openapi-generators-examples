import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        api_key: ApiKeyParamSchema,
        query: z.string().exactOptional(),
        limit: LimitParamSchema.exactOptional(),
        page: PageParamSchema.exactOptional(),
        filter: FilterParamSchema.exactOptional(),
        lon: AddressLongitudeParamSchema.exactOptional(),
        lat: AddressLatitudeParamSchema.exactOptional(),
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
      }),
    )
    .output(AddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
