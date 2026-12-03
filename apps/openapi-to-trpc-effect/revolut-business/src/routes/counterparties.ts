import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BankCountryCodeSchema,
  CounterpartiesSchema,
  CounterpartyCountriesResponseSchema,
  CounterpartyRequirementsResponseSchema,
  CurrencySchema,
  UpdateCounterpartyPaymentMethodAddressSchema,
} from '../components'

const t = initTRPC.create()

export const counterpartiesRouter = t.router({
  getCounterparties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          account_no: Schema.optionalKey(Schema.String),
          sort_code: Schema.optionalKey(Schema.String),
          iban: Schema.optionalKey(Schema.String),
          bic: Schema.optionalKey(Schema.String),
          created_before: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(
            Schema.withDecodingDefault(
              Effect.succeed('the date-time at which the request is made'),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CounterpartiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCounterpartiesCountries: t.procedure
    .output(Schema.toStandardSchemaV1(CounterpartyCountriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCounterpartiesFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: BankCountryCodeSchema,
          currency: CurrencySchema,
          recipient_type: Schema.Literals(['personal', 'business']),
          route: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CounterpartyRequirementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          counterparty_id: Schema.String.check(Schema.isUUID()),
          payment_method_id: Schema.String.check(Schema.isUUID()),
          address: UpdateCounterpartyPaymentMethodAddressSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
