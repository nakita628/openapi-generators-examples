import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1DonationsCarbonCalculate = os.getApiV1DonationsCarbonCalculate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1DonationsCarbonStats = os.getApiV1DonationsCarbonStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1DonationsCreate = os.postApiV1DonationsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1DonationsCryptoCalculate = os.getApiV1DonationsCryptoCalculate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1DonationsIndex = os.getApiV1DonationsIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1DonationsShow = os.getApiV1DonationsShow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NonprofitsList = os.getApiV1NonprofitsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NonprofitsShow = os.getApiV1NonprofitsShow.handler(async ({ input }) => { throw new Error('Not implemented') })
