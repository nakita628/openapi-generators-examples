import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBenzingaV1AnalystInsights = os.getBenzingaV1AnalystInsights.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBenzingaV1Analysts = os.getBenzingaV1Analysts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBenzingaV1BullsBearsSay = os.getBenzingaV1BullsBearsSay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBenzingaV1ConsensusRatingsTicker = os.getBenzingaV1ConsensusRatingsTicker.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBenzingaV1Earnings = os.getBenzingaV1Earnings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBenzingaV1Firms = os.getBenzingaV1Firms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBenzingaV1Guidance = os.getBenzingaV1Guidance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBenzingaV1Ratings = os.getBenzingaV1Ratings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBenzingaV2News = os.getBenzingaV2News.handler(async ({ input }) => { throw new Error('Not implemented') })
