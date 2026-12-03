import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameQuery = os.postV1betaNameQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentAudienceExports = os.getV1betaParentAudienceExports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentAudienceExports = os.postV1betaParentAudienceExports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaPropertyBatchRunPivotReports =
  os.postV1betaPropertyBatchRunPivotReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaPropertyBatchRunReports = os.postV1betaPropertyBatchRunReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaPropertyCheckCompatibility = os.postV1betaPropertyCheckCompatibility.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaPropertyRunPivotReport = os.postV1betaPropertyRunPivotReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaPropertyRunRealtimeReport = os.postV1betaPropertyRunRealtimeReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaPropertyRunReport = os.postV1betaPropertyRunReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
