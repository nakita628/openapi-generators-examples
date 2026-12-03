import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameStart = os.postV1betaNameStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameStop = os.postV1betaNameStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentCrawledUrls = os.getV1betaParentCrawledUrls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentFindingTypeStats = os.getV1betaParentFindingTypeStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentFindings = os.getV1betaParentFindings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentScanConfigs = os.getV1betaParentScanConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentScanConfigs = os.postV1betaParentScanConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentScanRuns = os.getV1betaParentScanRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
