import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSeries = os.getSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeriesSearch = os.getSeriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSeriesSearch = os.postSeriesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
