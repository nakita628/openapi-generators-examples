import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CountryInfoSchema,
  CultureDtoSchema,
  LocalizationOptionSchema,
  ParentalRatingSchema,
} from '../components'

const t = initTRPC.create()

export const LocalizationRouter = t.router({
  getLocalizationCountries: t.procedure.output(v.array(CountryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationCultures: t.procedure.output(v.array(CultureDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationOptions: t.procedure.output(v.array(LocalizationOptionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationParentalRatings: t.procedure.output(v.array(ParentalRatingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
