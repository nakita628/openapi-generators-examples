import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSeason = os.getSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeasonSearch = os.getSeasonSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSeasonSearch = os.postSeasonSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
