import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEtfGlobalV1Analytics = os.getEtfGlobalV1Analytics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfGlobalV1Constituents = os.getEtfGlobalV1Constituents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEtfGlobalV1FundFlows = os.getEtfGlobalV1FundFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfGlobalV1Profiles = os.getEtfGlobalV1Profiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfGlobalV1Taxonomies = os.getEtfGlobalV1Taxonomies.handler(async ({ input }) => { throw new Error('Not implemented') })
