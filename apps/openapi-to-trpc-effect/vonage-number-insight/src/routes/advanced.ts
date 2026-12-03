import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
} from '../components'

const t = initTRPC.create()

export const advancedRouter = t.router({
  getAdvancedAsyncFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml']),
          callback: Schema.String,
          number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
          country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
          cnam: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([NiResponseAsyncSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvancedFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml']),
          real_time_data: Schema.optionalKey(Schema.Boolean),
          number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
          country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
          cnam: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          NiResponseJsonAdvancedSyncSchema,
          NiResponseJsonAdvancedRoamingUnknownSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
