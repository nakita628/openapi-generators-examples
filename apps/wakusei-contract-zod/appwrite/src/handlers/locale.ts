import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocale = os.getLocale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocaleCodes = os.getLocaleCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocaleContinents = os.getLocaleContinents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocaleCountries = os.getLocaleCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocaleCountriesEu = os.getLocaleCountriesEu.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocaleCountriesPhones = os.getLocaleCountriesPhones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocaleCurrencies = os.getLocaleCurrencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocaleLanguages = os.getLocaleLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
