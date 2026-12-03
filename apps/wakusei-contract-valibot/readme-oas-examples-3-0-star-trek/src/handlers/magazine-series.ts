import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMagazineSeries = os.getMagazineSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMagazineSeriesSearch = os.getMagazineSeriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMagazineSeriesSearch = os.postMagazineSeriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
