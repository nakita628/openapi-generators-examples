import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBeaconAccountRiskV1Evaluate = os.postBeaconAccountRiskV1Evaluate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBeaconUserCreate = os.postBeaconUserCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBeaconUserGet = os.postBeaconUserGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBeaconUserReview = os.postBeaconUserReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBeaconReportCreate = os.postBeaconReportCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBeaconReportList = os.postBeaconReportList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBeaconReportSyndicationList = os.postBeaconReportSyndicationList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBeaconReportGet = os.postBeaconReportGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBeaconReportSyndicationGet = os.postBeaconReportSyndicationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBeaconUserUpdate = os.postBeaconUserUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBeaconDuplicateGet = os.postBeaconDuplicateGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBeaconUserHistoryList = os.postBeaconUserHistoryList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBeaconUserAccountInsightsGet = os.postBeaconUserAccountInsightsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
