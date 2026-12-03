import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatsCategories = os.getStatsCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsGameAdvanced = os.getStatsGameAdvanced.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsPlayerSeason = os.getStatsPlayerSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsSeason = os.getStatsSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsSeasonAdvanced = os.getStatsSeasonAdvanced.handler(async ({ input }) => { throw new Error('Not implemented') })
