import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: z.string().exactOptional(),
        account_no: z.string().exactOptional(),
        sort_code: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        bic: z.string().exactOptional(),
        created_before: z.iso
          .datetime({ offset: true })
          .default('the date-time at which the request is made')
          .exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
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
      z.object({
        country: BankCountryCodeSchema,
        currency: CurrencySchema,
        recipient_type: z.enum(['personal', 'business']),
        route: z.string().exactOptional(),
      }),
    )
    .output(CounterpartyRequirementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCounterpartiesCounterpartyIdPaymentMethodsPaymentMethodId: t.procedure
    .input(
      z.object({
        counterparty_id: z.uuid(),
        payment_method_id: z.uuid(),
        address: UpdateCounterpartyPaymentMethodAddressSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
