import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSeasonsNow = os.getSeasonsNow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeasonsYearSeason = os.getSeasonsYearSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeasons = os.getSeasons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeasonsUpcoming = os.getSeasonsUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
