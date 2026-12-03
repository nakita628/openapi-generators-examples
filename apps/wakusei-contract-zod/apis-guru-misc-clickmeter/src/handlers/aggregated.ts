import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAggregated = os.getAggregated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAggregatedList = os.getAggregatedList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAggregatedSummaryConversions = os.getAggregatedSummaryConversions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAggregatedSummaryDatapoints = os.getAggregatedSummaryDatapoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAggregatedSummaryGroups = os.getAggregatedSummaryGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
