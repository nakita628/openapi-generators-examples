import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AvailableNumbersSchema, CountrySchema, ResponseSchema } from '../components'

const t = initTRPC.create()

export const numberRouter = t.router({
  postNumberBuy: t.procedure.output(Schema.toStandardSchemaV1(ResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNumberCancel: t.procedure.output(Schema.toStandardSchemaV1(ResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNumberSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: CountrySchema,
          type: Schema.optionalKey(
            Schema.Literals(['landline', 'mobile-lvn', 'landline-toll-free']),
          ),
          pattern: Schema.optionalKey(Schema.String),
          search_pattern: Schema.Literals([0, 1, 2]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          features: Schema.optionalKey(
            Schema.Literals([
              'SMS',
              'VOICE',
              'SMS,VOICE',
              'MMS',
              'SMS,MMS',
              'VOICE,MMS',
              'SMS,MMS,VOICE',
            ]),
          ),
          size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          index: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvailableNumbersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberUpdate: t.procedure.output(Schema.toStandardSchemaV1(ResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
