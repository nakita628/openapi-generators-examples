import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { TimeDTOSchema } from '../components'

const t = initTRPC.create()

export const dictionariesRouter = t.router({
  getDictionariesActive: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDictionariesAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDictionariesCurrencyIsoCodeExchangeRate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ isoCode: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDictionariesCurrencyIsoCodeExchangeRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isoCode: Schema.String,
          dateFrom: Schema.optionalKey(TimeDTOSchema),
          exchangeRate: Schema.optionalKey(Schema.String),
          lastModification: Schema.optionalKey(TimeDTOSchema),
          originDetails: Schema.optionalKey(Schema.String),
          publicationDate: Schema.optionalKey(TimeDTOSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.String, nameEquals: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.String, nameEquals: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDictionariesTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
