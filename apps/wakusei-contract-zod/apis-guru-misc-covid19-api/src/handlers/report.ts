import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportCountryAll = os.getReportCountryAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportCountryCode = os.getReportCountryCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportCountryName = os.getReportCountryName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReportTotals = os.getReportTotals.handler(async ({ input }) => { throw new Error('Not implemented') })
