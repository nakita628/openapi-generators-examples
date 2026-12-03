import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMutualFundsFamily = os.getMutualFundsFamily.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMutualFundsList = os.getMutualFundsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMutualFundsType = os.getMutualFundsType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMutualFundsWorld = os.getMutualFundsWorld.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMutualFundsWorldComposition = os.getMutualFundsWorldComposition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMutualFundsWorldPerformance = os.getMutualFundsWorldPerformance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMutualFundsWorldPurchaseInfo = os.getMutualFundsWorldPurchaseInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMutualFundsWorldRatings = os.getMutualFundsWorldRatings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMutualFundsWorldRisk = os.getMutualFundsWorldRisk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMutualFundsWorldSummary = os.getMutualFundsWorldSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMutualFundsWorldSustainability = os.getMutualFundsWorldSustainability.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
