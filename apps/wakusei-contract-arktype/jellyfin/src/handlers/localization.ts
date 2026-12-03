import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocalizationCountries = os.getLocalizationCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocalizationCultures = os.getLocalizationCultures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocalizationOptions = os.getLocalizationOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocalizationParentalRatings = os.getLocalizationParentalRatings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
