import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataV1Availability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ entity_id: Schema.String, app_token: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1ConstraintVariable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variable: Schema.String,
          entity_id: Schema.String,
          constraint: Schema.String,
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1MapNew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variable: Schema.String,
          entity_id: Schema.String,
          constraint: Schema.optionalKey(Schema.String),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataV1Values: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          variable: Schema.String,
          entity_id: Schema.optionalKey(Schema.String),
          forecast: Schema.optionalKey(Schema.Number),
          describe: Schema.optionalKey(Schema.Boolean),
          format: Schema.optionalKey(Schema.Literal('google')),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
