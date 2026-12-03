import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ContinentListSchema,
  CountryListSchema,
  CurrencyListSchema,
  LanguageListSchema,
  LocaleCodeListSchema,
  LocaleSchema,
  PhoneListSchema,
} from '../components'

const t = initTRPC.create()

export const localeRouter = t.router({
  getLocale: t.procedure.output(Schema.toStandardSchemaV1(LocaleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleCodes: t.procedure.output(Schema.toStandardSchemaV1(LocaleCodeListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleContinents: t.procedure
    .output(Schema.toStandardSchemaV1(ContinentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocaleCountries: t.procedure.output(Schema.toStandardSchemaV1(CountryListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocaleCountriesEu: t.procedure
    .output(Schema.toStandardSchemaV1(CountryListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocaleCountriesPhones: t.procedure
    .output(Schema.toStandardSchemaV1(PhoneListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocaleCurrencies: t.procedure
    .output(Schema.toStandardSchemaV1(CurrencyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocaleLanguages: t.procedure
    .output(Schema.toStandardSchemaV1(LanguageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
