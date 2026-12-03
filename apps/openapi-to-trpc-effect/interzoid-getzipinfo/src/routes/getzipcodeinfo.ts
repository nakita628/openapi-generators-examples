import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getzipcodeinfoRouter = t.router({
  getGetzipcodeinfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, zip: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AreaSquareMiles: Schema.optionalKey(Schema.String),
          City: Schema.optionalKey(Schema.String),
          Code: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
          ElderlyHouseholdPercent: Schema.optionalKey(Schema.String),
          FarmerHouseholdPercent: Schema.optionalKey(Schema.String),
          IncomePercent100k: Schema.optionalKey(Schema.String),
          IncomePercent200k: Schema.optionalKey(Schema.String),
          IncomePercent50k: Schema.optionalKey(Schema.String),
          Latitude: Schema.optionalKey(Schema.String),
          Longitude: Schema.optionalKey(Schema.String),
          MarriedHouseholdPercent: Schema.optionalKey(Schema.String),
          Population: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(Schema.String),
          ZipCode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
