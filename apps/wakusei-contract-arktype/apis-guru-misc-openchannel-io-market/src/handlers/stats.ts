import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postStatsIncrementField = os.postStatsIncrementField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsSeriesPeriodFields = os.getStatsSeriesPeriodFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatsTotal = os.getStatsTotal.handler(async ({ input }) => { throw new Error('Not implemented') })
