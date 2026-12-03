import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Reports = os.getV2Reports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Reports = os.postV2Reports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ReportsRecords = os.getV2ReportsRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ReportsReportId = os.getV2ReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2ReportsReportId = os.deleteV2ReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
