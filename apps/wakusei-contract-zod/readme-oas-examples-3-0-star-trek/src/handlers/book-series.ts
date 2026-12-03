import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBookSeries = os.getBookSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookSeriesSearch = os.getBookSeriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookSeriesSearch = os.postBookSeriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
