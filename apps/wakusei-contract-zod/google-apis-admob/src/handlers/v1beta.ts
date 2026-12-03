import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaAccounts = os.getV1betaAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentAdSources = os.getV1betaParentAdSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentAdUnits = os.getV1betaParentAdUnits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentApps = os.getV1betaParentApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentMediationReportGenerate =
  os.postV1betaParentMediationReportGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentNetworkReportGenerate =
  os.postV1betaParentNetworkReportGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
