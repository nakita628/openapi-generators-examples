import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  getCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegion: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, region: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ country: Schema.String, region: Schema.String, district: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrictWard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          region: Schema.String,
          district: Schema.String,
          ward: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrictWardStreet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          region: Schema.String,
          district: Schema.String,
          ward: Schema.String,
          street: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
