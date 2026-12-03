import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatDriverRaceProjectionsRaceid = os.getFormatDriverRaceProjectionsRaceid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatDriverDriverid = os.getFormatDriverDriverid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatDrivers = os.getFormatDrivers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatRaceresultRaceid = os.getFormatRaceresultRaceid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFormatRacesSeason = os.getFormatRacesSeason.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormatSeries = os.getFormatSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
