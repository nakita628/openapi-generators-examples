import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        name: v.optional(v.string()),
        account_no: v.optional(v.string()),
        sort_code: v.optional(v.string()),
        iban: v.optional(v.string()),
        bic: v.optional(v.string()),
        created_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'the date-time at which the request is made',
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
      }),
    )
    .output(CounterpartiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCounterpartiesCountries: t.procedure.output(CounterpartyCountriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCounterpartiesFields: t.procedure
    .input(
      v.object({
        country: BankCountryCodeSchema,
        currency: CurrencySchema,
        recipient_type: v.picklist(['personal', 'business']),
        route: v.optional(v.string()),
      }),
    )
    .output(CounterpartyRequirementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      v.object({
        counterparty_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_method_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        address: UpdateCounterpartyPaymentMethodAddressSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
