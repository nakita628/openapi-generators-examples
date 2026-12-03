import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BankAccountCreatePlainSchema,
  BankAccountUpdatePlainSchema,
  PayPalAccountSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardUpdatePlainSchema,
  PaymentInstrument2Schema,
  PaymentInstrumentCreateTokenSchema,
  PaymentInstrumentUpdateTokenSchema,
} from '../components'

const t = initTRPC.create()

export const paymentInstrumentsRouter = t.router({
  getPaymentInstruments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          q: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentInstrument2Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInstruments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          PaymentInstrumentCreateTokenSchema,
          PaymentCardCreatePlainSchema,
          BankAccountCreatePlainSchema,
          PayPalAccountSchema,
        ]),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentInstrument2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentInstrumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentInstrument2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentInstrumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          body: Schema.Union([
            PaymentInstrumentUpdateTokenSchema,
            PaymentCardUpdatePlainSchema,
            BankAccountUpdatePlainSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentInstrument2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInstrumentsIdDeactivation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[@~\-\.\w]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentInstrument2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
