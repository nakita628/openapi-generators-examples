import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchCities = os.getSearchCities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchExplore = os.getSearchExplore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchLargeAssets = os.postSearchLargeAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchMetadata = os.postSearchMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchPerson = os.getSearchPerson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchPlaces = os.getSearchPlaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchRandom = os.postSearchRandom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchSmart = os.postSearchSmart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchStatistics = os.postSearchStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchSuggestions = os.getSearchSuggestions.handler(async ({ input }) => { throw new Error('Not implemented') })
