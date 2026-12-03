import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInventoryAmazonIpi = os.postInventoryAmazonIpi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoryCaryyingCost = os.postInventoryCaryyingCost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInventoryEoq = os.postInventoryEoq.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoryFillRate = os.postInventoryFillRate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoryFinancialImapctForecastAccuracy =
  os.postInventoryFinancialImapctForecastAccuracy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoryInventoryTurnover = os.postInventoryInventoryTurnover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInventoryLtd = os.postInventoryLtd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoryMoq = os.postInventoryMoq.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoryOptimalServiceLevel = os.postInventoryOptimalServiceLevel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInventoryReorderPoint = os.postInventoryReorderPoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInventorySafetyStock = os.postInventorySafetyStock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInventoryServiceLevel = os.postInventoryServiceLevel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInventoryTurns = os.postInventoryTurns.handler(async ({ input }) => { throw new Error('Not implemented') })
