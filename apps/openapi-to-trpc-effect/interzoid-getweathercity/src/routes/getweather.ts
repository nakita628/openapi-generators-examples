import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getweatherRouter = t.router({
  getGetweather: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ license: Schema.String, city: Schema.String, state: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          City: Schema.optionalKey(Schema.String),
          Code: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
          RelativeHumidity: Schema.optionalKey(Schema.String),
          State: Schema.optionalKey(Schema.String),
          TempC: Schema.optionalKey(Schema.String),
          TempF: Schema.optionalKey(Schema.String),
          VisibilityMiles: Schema.optionalKey(Schema.String),
          Weather: Schema.optionalKey(Schema.String),
          WindDir: Schema.optionalKey(Schema.String),
          WindMPH: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
