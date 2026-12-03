import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInferenceCostTotal = os.getInferenceCostTotal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInferenceCostTimeseries = os.getInferenceCostTimeseries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
