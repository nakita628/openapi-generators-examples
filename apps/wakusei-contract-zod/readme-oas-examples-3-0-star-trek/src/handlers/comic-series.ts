import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComicSeries = os.getComicSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComicSeriesSearch = os.getComicSeriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postComicSeriesSearch = os.postComicSeriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
