import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFedV1FundingConditions = os.getFedV1FundingConditions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFedV1Inflation = os.getFedV1Inflation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFedV1InflationExpectations = os.getFedV1InflationExpectations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFedV1LaborMarket = os.getFedV1LaborMarket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFedV1TreasuryYields = os.getFedV1TreasuryYields.handler(async ({ input }) => { throw new Error('Not implemented') })
