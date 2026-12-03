import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CountryInfoSchema,
  CultureDtoSchema,
  LocalizationOptionSchema,
  ParentalRatingSchema,
} from '../components'

const t = initTRPC.create()

export const LocalizationRouter = t.router({
  getLocalizationCountries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CountryInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationCultures: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CultureDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationOptions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LocalizationOptionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationParentalRatings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ParentalRatingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
