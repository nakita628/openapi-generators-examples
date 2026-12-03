import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHealthReport = os.getHealthReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHealthReportFeature = os.getHealthReportFeature.handler(async ({ input }) => { throw new Error('Not implemented') })
