import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CountryInfoSchema,
  CultureDtoSchema,
  LocalizationOptionSchema,
  ParentalRatingSchema,
} from '../components'

export const getLocalizationCountries = os
  .route({
    method: 'GET',
    path: '/Localization/Countries',
    tags: ['Localization'],
    summary: 'Gets known countries.',
    successDescription: 'Known countries returned.',
  })
  .output(v.array(CountryInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocalizationCultures = os
  .route({
    method: 'GET',
    path: '/Localization/Cultures',
    tags: ['Localization'],
    summary: 'Gets known cultures.',
    successDescription: 'Known cultures returned.',
  })
  .output(v.array(CultureDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocalizationOptions = os
  .route({
    method: 'GET',
    path: '/Localization/Options',
    tags: ['Localization'],
    summary: 'Gets localization options.',
    successDescription: 'Localization options returned.',
  })
  .output(v.array(LocalizationOptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocalizationParentalRatings = os
  .route({
    method: 'GET',
    path: '/Localization/ParentalRatings',
    tags: ['Localization'],
    summary: 'Gets known parental ratings.',
    successDescription: 'Known parental ratings returned.',
  })
  .output(v.array(ParentalRatingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
