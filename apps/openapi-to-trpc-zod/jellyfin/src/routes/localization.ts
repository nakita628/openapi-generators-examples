import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CountryInfoSchema,
  CultureDtoSchema,
  LocalizationOptionSchema,
  ParentalRatingSchema,
} from '../components'

const t = initTRPC.create()

export const LocalizationRouter = t.router({
  getLocalizationCountries: t.procedure.output(z.array(CountryInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationCultures: t.procedure.output(z.array(CultureDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationOptions: t.procedure.output(z.array(LocalizationOptionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocalizationParentalRatings: t.procedure.output(z.array(ParentalRatingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
